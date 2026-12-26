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
import { NotFoundPage, Products } from '~pages';

const rootRoute = createRootRoute({
  component: Layout,
  notFoundComponent: NotFoundPage,
  loader: () => useShopStore.getState().loadProducts(),
});

const { PRODUCTS, BASKET, PRODUCT } = ROUTES;

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: PRODUCTS.path });
  },
});

const ProductRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: PRODUCTS.path,
  component: Products,
});

const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: PRODUCT.path,
  component: () => <h2>{PRODUCT.name}</h2>,
});

const basketRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: BASKET.path,
  component: () => <h2>{BASKET.name}</h2>,
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  ProductRoute,
  productDetailRoute,
  basketRoute,
]);

export const createAppRouter = (history?: RouterHistory) => createRouter({ routeTree, history });
