import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryHistory } from '@tanstack/react-router';
import { describe, expect, it, vi } from 'vitest';

import { getCharacter } from '~api';
import { EMPTY_PAGE, GENDERS, STATUSES } from '~constants';
import { createAppRouter } from '~router';
import type { CharacterType } from '~types';

import { App } from '../../../../App';

vi.mock('~api', () => ({
  getCharacters: () => ({ status: 'success', data: EMPTY_PAGE }),
  getCharacter: vi.fn(),
}));

const character: CharacterType = {
  id: 21,
  name: 'Aqua Rick',
  status: STATUSES.ALIVE,
  species: 'Humanoid',
  type: '',
  gender: GENDERS.MALE,
  origin: { name: 'unknown', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'rick.webp',
  episode: [],
  url: '',
  created: '',
};

const renderAt = (path: string) => {
  const testRouter = createAppRouter(createMemoryHistory({ initialEntries: [path] }));
  render(<App router={testRouter} />);
  return testRouter;
};

describe('CharacterDetailPanel', () => {
  it('shows the character when the request succeeds', async () => {
    vi.mocked(getCharacter).mockResolvedValue({
      status: 'success',
      data: character,
    });

    renderAt('/catalog/21');

    expect(await screen.findByRole('heading', { name: 'Aqua Rick' })).toBeInTheDocument();
  });

  it('shows the error message when the request fails', async () => {
    vi.mocked(getCharacter).mockResolvedValue({
      status: 'error',
      error: 'Character not found',
    });

    renderAt('/catalog/99999');

    expect(await screen.findByText('Character not found')).toBeInTheDocument();
  });

  it('closes to the catalog and keeps the page in the URL', async () => {
    vi.mocked(getCharacter).mockResolvedValue({
      status: 'success',
      data: character,
    });
    const user = userEvent.setup();
    const testRouter = renderAt('/catalog/21?page=2');

    await screen.findByRole('heading', { name: 'Aqua Rick' });
    await user.click(screen.getByRole('button', { name: 'close' }));

    await waitFor(() => expect(testRouter.state.location.pathname).toBe('/catalog'));
    expect(testRouter.state.location.search).toMatchObject({ page: 2 });
  });
});
