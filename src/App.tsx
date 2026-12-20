import { RouterProvider } from '@tanstack/react-router';
import { createAppRouter } from '~router';

import './styles/app.css';

export const router = createAppRouter();

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export function App({ router: appRouter = router }: { router?: typeof router }) {
  return <RouterProvider router={appRouter} />;
}
