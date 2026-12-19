import { RouterProvider } from '@tanstack/react-router';

import './styles/app.css';
import { createAppRouter } from '~router';

export const router = createAppRouter();

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export function App({ router: appRouter = router }: { router?: typeof router }) {
  return <RouterProvider router={appRouter} />;
}
