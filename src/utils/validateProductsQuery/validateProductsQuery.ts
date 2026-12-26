import type { ProductsParamsPayloadType } from '~types';

export const validateProductsQuery = (raw: Record<string, unknown>): ProductsParamsPayloadType => {
  const limit = Number(raw.limit);
  const sort = raw.sort === 'asc' || raw.sort === 'desc' ? raw.sort : undefined;
  const category =
    typeof raw.category === 'string' && raw.category.trim() ? raw.category : undefined;

  return {
    limit: Number.isInteger(limit) && limit > 0 ? limit : undefined,
    sort,
    category,
  };
};
