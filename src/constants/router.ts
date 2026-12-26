export const ROUTES_KEYS = {
  PRODUCTS: 'PRODUCTS',
  PRODUCT: 'PRODUCT',
  BASKET: 'BASKET',
} as const;

export const ROUTES_ARRAY = Object.values(ROUTES_KEYS);

export const ROUTES = {
  [ROUTES_KEYS.PRODUCTS]: {
    name: 'Products',
    path: '/products',
  },
  [ROUTES_KEYS.PRODUCT]: {
    name: 'Product',
    path: '/products/$productId',
  },
  [ROUTES_KEYS.BASKET]: {
    name: 'Basket',
    path: '/basket',
  },
} as const;
