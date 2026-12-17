import { render, screen, within } from '@testing-library/react';
import { createMemoryHistory } from '@tanstack/react-router';
import { ABOUT, CATALOG, NOT_FOUND } from '~constants';
import { App, createAppRouter } from './App';

const renderAt = (path: string) => {
  const testRouter = createAppRouter(createMemoryHistory({ initialEntries: [path] }));
  render(<App router={testRouter} />);
  return testRouter;
};

describe('App routing', () => {
  it.each([
    ['/catalog', CATALOG],
    ['/about', ABOUT],
  ])('renders %s inside the layout', async (path, pageHeading) => {
    renderAt(path);

    const main = await screen.findByRole('main');
    expect(await within(main).findByRole('heading', { name: pageHeading })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('renders the not-found page for an unknown URL', async () => {
    renderAt('/unknown');

    expect(await screen.findByRole('heading', { name: NOT_FOUND })).toBeInTheDocument();
  });

  it('redirects the root path to the catalog', async () => {
    const testRouter = renderAt('/');

    const main = await screen.findByRole('main');
    expect(await within(main).findByRole('heading', { name: CATALOG })).toBeInTheDocument();
    expect(testRouter.state.location.pathname).toBe('/catalog');
  });
});
