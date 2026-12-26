import { render, screen, waitFor, within } from '@testing-library/react';
import { createMemoryHistory } from '@tanstack/react-router';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '~context';

import { getProduct, getProducts } from '~api';
import { createAppRouter } from '~router';
import { GO_TO_CATALOG, PAGE_NOT_FOUND, ROUTES } from '~constants';

import { App } from './App';

vi.mock('~api', () => ({
  getProducts: vi.fn(),
  getProduct: vi.fn(),
}));

const PRODUCT = {
  id: 1,
  title: 'Backpack',
  price: 109.95,
  description: 'Your perfect pack',
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/1.png',
  rating: { rate: 3.9, count: 120 },
};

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
  PRODUCT: { name: PRODUCT_TITLE },
  BASKET: { path: BASKET_PATH, name: BASKET_NAME },
} = ROUTES;

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getProducts).mockResolvedValue({ status: 'success', data: [] });
  vi.mocked(getProduct).mockResolvedValue({ status: 'success', data: PRODUCT });
});

describe('App routing', () => {
  it.each([
    [PRODUCTS_PATH, PRODUCTS_NAME],
    [BASKET_PATH, BASKET_NAME],
    ['/products/1', PRODUCT_TITLE],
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

  it('shows the not-found page and links back to the catalog', async () => {
    renderAt('/unknown');

    expect(await screen.findByRole('heading', { name: PAGE_NOT_FOUND })).toBeInTheDocument();

    await userEvent.click(screen.getByText(GO_TO_CATALOG));

    expect(await screen.findByRole('heading', { name: PRODUCTS_NAME })).toBeInTheDocument();
  });

  it('passes validated search params to the products loader', async () => {
    renderAt(`${PRODUCTS_PATH}?limit=5&sort=desc&category=jewelery`);

    await waitFor(() =>
      expect(getProducts).toHaveBeenCalledWith(
        { limit: 5, sort: 'desc', category: 'jewelery' },
        expect.anything(),
      ),
    );
  });
});
