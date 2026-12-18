import { RouterProvider, createRouter, type RouterHistory } from '@tanstack/react-router';
import { routeTree } from '~router';
import './styles/app.css';

export const createAppRouter = (history?: RouterHistory) => createRouter({ routeTree, history });

export const router = createAppRouter();

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export function App({ router: appRouter = router }: { router?: typeof router }) {
  return <RouterProvider router={appRouter} />;
}
