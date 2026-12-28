export type ProductRatingType = {
  rate: number;
  count: number;
};

export type ProductType = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRatingType;
};

export type ApiErrorType = { error: string };

export type ApiResponseType<T> =
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };

export type ProductsParamsPayloadType = {
  limit?: number;
  sort?: 'asc' | 'desc';
  category?: string;
};
