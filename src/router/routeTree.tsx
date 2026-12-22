import {
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
  type RouterHistory,
} from '@tanstack/react-router';

import { getCharacter, getCharacters } from '~api';
import { ROUTES } from '~constants';
import { Layout } from '~layout';
import {
  AboutPage,
  CatalogPage,
  NotFoundPage,
  CharacterDetailPanel,
  CharacterPlaceholder,
} from '~pages';
import { validateCatalogSearch } from '~utils';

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
  validateSearch: validateCatalogSearch,
  loaderDeps: ({ search }) => ({ page: search.page, search: search.search }),
  loader: ({ deps, abortController }) => getCharacters(deps, abortController.signal),
  component: CatalogPage,
  pendingMs: 300,
});

const catalogIndexRoute = createRoute({
  getParentRoute: () => catalogRoute,
  path: '/',
  component: CharacterPlaceholder,
});

const characterRoute = createRoute({
  getParentRoute: () => catalogRoute,
  path: '$characterId',
  loader: ({ params, abortController }) =>
    getCharacter(+params.characterId, abortController.signal),
  component: CharacterDetailPanel,
  pendingMs: 300,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: ROUTES.ABOUT.path,
  component: AboutPage,
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  catalogRoute.addChildren([catalogIndexRoute, characterRoute]),
  aboutRoute,
]);

export const createAppRouter = (history?: RouterHistory) => createRouter({ routeTree, history });
