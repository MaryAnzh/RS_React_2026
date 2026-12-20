export const ROUTES_KEYS = {
  CATALOG: 'CATALOG',
  ABOUT: 'ABOUT',
  CHARACTER: 'CHARACTER',
} as const;

export const ROUTES_ARRAY = Object.values(ROUTES_KEYS);

export const ROUTES = {
  [ROUTES_KEYS.CATALOG]: {
    name: 'Catalog',
    path: '/catalog',
  },
  [ROUTES_KEYS.CHARACTER]: { name: 'Character', path: '/catalog/$characterId' },
  [ROUTES_KEYS.ABOUT]: {
    name: 'About',
    path: '/about',
  },
} as const;
