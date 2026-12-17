import { createRootRoute, createRoute, redirect } from '@tanstack/react-router';

import { ROUTES } from '~constants';
import { AboutPage, CatalogPage, NotFoundPage } from '~pages';
import { Layout } from '~layout';

const rootRoute = createRootRoute({
  component: Layout,
  notFoundComponent: NotFoundPage,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: ROUTES.CATALOG.path });
  },
});

const catalogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: ROUTES.CATALOG.path,
  component: CatalogPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: ROUTES.ABOUT.path,
  component: AboutPage,
});

export const routeTree = rootRoute.addChildren([indexRoute, catalogRoute, aboutRoute]);
