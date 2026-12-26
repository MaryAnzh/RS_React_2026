import { BASE_URL } from '~constants';
import type { ApiResponseType, ProductsParamsPayloadType, ProductType } from '~types';
import { isProduct, isProducts, isCategories } from '~utils';

import { getData } from './service';

export const getProducts = (
  { limit, sort, category }: ProductsParamsPayloadType = {},
  signal?: AbortSignal,
): Promise<ApiResponseType<ProductType[]>> => {
  if (category) {
    return getData(
      `${BASE_URL}/products/category/${encodeURIComponent(category)}`,
      isProducts,
      signal,
    );
  }

  const query = new URLSearchParams();
  if (limit) query.set('limit', String(limit));
  if (sort) query.set('sort', sort);

  const suffix = query.toString() ? `?${query}` : '';
  return getData(`${BASE_URL}/products${suffix}`, isProducts, signal);
};

export const getProduct = (
  id: number,
  signal?: AbortSignal,
): Promise<ApiResponseType<ProductType>> =>
  getData(`${BASE_URL}/products/${id}`, isProduct, signal);

export const getCategories = (signal?: AbortSignal): Promise<ApiResponseType<string[]>> =>
  getData(`${BASE_URL}/products/categories`, isCategories, signal);
