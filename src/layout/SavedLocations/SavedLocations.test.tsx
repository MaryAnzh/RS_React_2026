import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import type { SavedLocation } from '~types';

import { SavedLocations } from './SavedLocations';

const minsk: SavedLocation = {
  id: 'minsk-metric',
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.57,
  units: 'metric',
  status: 'success',
  weather: { temp: 4.6, code: 3, fetchedAt: 1765620000000 },
};

vi.mock('~api', () => ({
  fetchWeather: vi.fn(() => new Promise(() => {})),
}));

function renderList(locations: SavedLocation[] = [minsk]) {
  const dispatch = vi.fn();
  render(<SavedLocations locations={locations} dispatch={dispatch} />);
  return { dispatch };
}

describe('SavedLocations', () => {
  it('shows an empty message when nothing is saved', () => {
    renderList([]);
    expect(screen.getByText('No saved locations yet.')).toBeInTheDocument();
  });

  it('renders a weather card for a loaded location', () => {
    renderList();
    expect(screen.getByRole('heading', { name: 'Minsk' })).toBeInTheDocument();
    expect(screen.getByText('5°C')).toBeInTheDocument();
  });

  it('shows a loading status while the location is fetched', () => {
    renderList([{ ...minsk, status: 'loading', weather: undefined }]);
    expect(screen.getByRole('status')).toHaveTextContent('Minsk');
  });

  it('shows an alert when the location failed to load', () => {
    renderList([{ ...minsk, status: 'error', weather: undefined }]);
    expect(screen.getByRole('alert')).toHaveTextContent('Minsk');
  });

  it('dispatches refetchStarted for the location', async () => {
    const user = userEvent.setup();
    const { dispatch } = renderList();
    await user.click(screen.getByRole('button', { name: 'Refetch Minsk' }));
    expect(dispatch).toHaveBeenCalledWith({
      type: 'refetchStarted',
      id: 'minsk-metric',
    });
  });

  it('dispatches removed for the location', async () => {
    const user = userEvent.setup();
    const { dispatch } = renderList();
    await user.click(screen.getByRole('button', { name: 'Remove Minsk' }));
    expect(dispatch).toHaveBeenCalledWith({
      type: 'removed',
      id: 'minsk-metric',
    });
  });
});
