import { render, screen, waitFor, within } from '@testing-library/react';
import { createMemoryHistory } from '@tanstack/react-router';
import { ThemeProvider } from '~context';

import { createAppRouter } from '~router';
import { PAGE_NOT_FOUND, ROUTES } from '~constants';

import { App } from './App';
import { getProducts } from '~api';

const renderAt = (path: string) => {
  const testRouter = createAppRouter(createMemoryHistory({ initialEntries: [path] }));
  render(
    <ThemeProvider>
      <App router={testRouter} />
    </ThemeProvider>,
  );
  return testRouter;
};

const {
  PRODUCTS: { path: PRODUCTS_PATH, name: PRODUCTS_NAME },
  BASKET: { path: BASKET_PATH, name: BASKET_NAME },
} = ROUTES;

vi.mock('~api', () => ({
  getProducts: vi.fn(),
}));

beforeEach(() => {
  vi.mocked(getProducts).mockResolvedValue({
    status: 'success',
    data: [],
  });
});

describe('App routing', () => {
  it.each([
    [PRODUCTS_PATH, PRODUCTS_NAME],
    [BASKET_PATH, BASKET_NAME],
  ])('renders %s inside the layout', async (path, pageHeading) => {
    renderAt(path);

    const main = await screen.findByRole('main');
    expect(await within(main).findByRole('heading', { name: pageHeading })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('redirects the root path to the products page', async () => {
    const testRouter = renderAt('/');

    await waitFor(() => expect(testRouter.state.location.pathname).toBe(PRODUCTS_PATH));
  });

  it.each(['/unknown', '/products/1'])('shows 404 for %s', async (path) => {
    renderAt(path);

    expect(await screen.findByText('404')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: PAGE_NOT_FOUND })).toBeInTheDocument();
  });
});
