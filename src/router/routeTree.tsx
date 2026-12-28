import {
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
  type RouterHistory,
} from '@tanstack/react-router';
import { useShopStore } from '~state';

import { ROUTES } from '~constants';
import { Layout } from '~layout';
import { BasketPage, NotFoundPage, Products } from '~pages';

const rootRoute = createRootRoute({
  component: Layout,
  notFoundComponent: NotFoundPage,
  loader: () => useShopStore.getState().loadProducts(),
});

const { PRODUCTS, BASKET } = ROUTES;

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: PRODUCTS.path });
  },
});

const ProductsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: PRODUCTS.path,
  component: Products,
});

const basketRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: BASKET.path,
  component: BasketPage,
});

export const routeTree = rootRoute.addChildren([indexRoute, ProductsRoute, basketRoute]);

export const createAppRouter = (history?: RouterHistory) => createRouter({ routeTree, history });
