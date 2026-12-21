import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { ROUTES, ROUTES_ARRAY } from '~constants';
import { Nav } from './Nav';

vi.mock('@tanstack/react-router', () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));

describe('Nav', () => {
  it.each([ROUTES_ARRAY[0], ROUTES_ARRAY[1]])('renders a link for %s', (key) => {
    render(<Nav />);

    expect(screen.getByRole('link', { name: ROUTES[key].name })).toHaveAttribute(
      'href',
      ROUTES[key].path,
    );
  });
});
