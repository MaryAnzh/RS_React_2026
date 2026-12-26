import type { ApiErrorType, ProductType, ProductRatingType } from '~types';

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const isString = (v: unknown): v is string => typeof v === 'string';
const isNumber = (v: unknown): v is number => typeof v === 'number';

const isProductRating = (v: unknown): v is ProductRatingType =>
  isRecord(v) && isNumber(v.rate) && isNumber(v.count);

export const isProduct = (v: unknown): v is ProductType =>
  isRecord(v) &&
  isNumber(v.id) &&
  isString(v.title) &&
  isNumber(v.price) &&
  isString(v.description) &&
  isString(v.category) &&
  isString(v.image) &&
  isProductRating(v.rating);

export const isProducts = (v: unknown): v is ProductType[] =>
  Array.isArray(v) && v.every((item) => isProduct(item));

export const isCategories = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((item) => isString(item));

export const isApiError = (v: unknown): v is ApiErrorType => isRecord(v) && isString(v.error);
