import { render, screen, within } from '@testing-library/react';
import { createMemoryHistory } from '@tanstack/react-router';

import { createAppRouter } from '~router';
import { EMPTY_PAGE, GO_TO_CATALOG, PAGE_NOT_FOUND, ROUTES } from '~constants';

import { App } from './App';
import userEvent from '@testing-library/user-event';

vi.mock('~api', () => ({
  getCharacters: () => ({
    status: 'success',
    data: EMPTY_PAGE,
  }),
}));

const renderAt = (path: string) => {
  const testRouter = createAppRouter(createMemoryHistory({ initialEntries: [path] }));
  render(<App router={testRouter} />);
  return testRouter;
};

describe('App routing', () => {
  const {
    CATALOG: { path: CATALOG_PATH, name: CATALOG_NAME },
    ABOUT: { path: ABOUT_PATH, name: ABOUT_NAME },
  } = ROUTES;

  it.each([
    [CATALOG_PATH, CATALOG_NAME],
    [ABOUT_PATH, ABOUT_NAME],
  ])('renders %s inside the layout', async (path, pageHeading) => {
    renderAt(path);

    const main = await screen.findByRole('main');
    expect(await within(main).findByRole('heading', { name: pageHeading })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('renders the not-found page for an unknown URL', async () => {
    renderAt('/unknown');

    expect(await screen.findByRole('heading', { name: PAGE_NOT_FOUND })).toBeInTheDocument();
  });

  it('redirects the root path to the catalog', async () => {
    const testRouter = renderAt('/');

    const main = await screen.findByRole('main');
    expect(await within(main).findByRole('heading', { name: CATALOG_NAME })).toBeInTheDocument();
    expect(testRouter.state.location.pathname).toBe(CATALOG_PATH);
  });
});

describe('App routing 2', () => {
  const {
    CATALOG: { path: CATALOG_PATH, name: CATALOG_NAME },
  } = ROUTES;

  it('navigates from the not-found page back to the catalog', async () => {
    const user = userEvent.setup();
    const testRouter = renderAt('/unknown');

    await user.click(await screen.findByRole('link', { name: GO_TO_CATALOG }));

    const main = await screen.findByRole('main');
    expect(await within(main).findByRole('heading', { name: CATALOG_NAME })).toBeInTheDocument();
    expect(testRouter.state.location.pathname).toBe(CATALOG_PATH);
  });
});
