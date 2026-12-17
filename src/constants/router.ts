export const ROUTES_KEYS = {
  CATALOG: 'CATALOG',
  ABOUT: 'ABOUT',
} as const;

export const ROUTES_ARRAY = Object.values(ROUTES_KEYS);

export const ROUTES = {
  CATALOG: {
    name: 'Catalog',
    path: '/catalog',
  },
  ABOUT: {
    name: 'About',
    path: '/about',
  },
} as const;
