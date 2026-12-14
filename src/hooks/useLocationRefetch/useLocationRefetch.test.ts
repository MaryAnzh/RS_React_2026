import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchWeather } from '~api';
import { errorMessage } from '~state';
import type { SavedLocation, WeatherSnapshot } from '~types';

import { useLocationRefetch } from './useLocationRefetch';

vi.mock('~api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('~api')>()),
  fetchWeather: vi.fn(),
}));
const fetchMock = vi.mocked(fetchWeather);

const loading: SavedLocation = {
  id: 'minsk-metric',
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.57,
  units: 'metric',
  status: 'loading',
};

const success: SavedLocation = {
  ...loading,
  status: 'success',
  weather: { temp: 5, code: 3, fetchedAt: 1 },
};

const neverSettles = () => new Promise<WeatherSnapshot>(() => {});

beforeEach(() => {
  fetchMock.mockReset();
});

describe('useLocationRefetch', () => {
  it('dispatches refetchSucceeded with the new weather', async () => {
    const weather = { temp: 7, code: 1, fetchedAt: 3 };
    fetchMock.mockResolvedValue(weather);
    const dispatch = vi.fn();

    renderHook(() => useLocationRefetch(loading, dispatch));

    await waitFor(() =>
      expect(dispatch).toHaveBeenCalledWith({
        type: 'refetchSucceeded',
        id: 'minsk-metric',
        weather,
      }),
    );
  });

  it('dispatches refetchFailed with a readable message', async () => {
    const failure = new Error('network down');
    fetchMock.mockRejectedValue(failure);
    const dispatch = vi.fn();

    renderHook(() => useLocationRefetch(loading, dispatch));

    await waitFor(() =>
      expect(dispatch).toHaveBeenCalledWith({
        type: 'refetchFailed',
        id: 'minsk-metric',
        error: errorMessage(failure),
      }),
    );
  });

  it('does not fetch a location that is not loading', () => {
    const dispatch = vi.fn();

    renderHook(() => useLocationRefetch(success, dispatch));

    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe('useLocationRefetch_2', () => {
  it('sends one request when the component re-renders', () => {
    fetchMock.mockImplementation(neverSettles);
    const dispatch = vi.fn();

    const { rerender } = renderHook(() => useLocationRefetch(loading, dispatch));
    rerender();

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('cancels the request and drops the answer after unmount', async () => {
    let answer!: (weather: WeatherSnapshot) => void;
    fetchMock.mockReturnValue(
      new Promise<WeatherSnapshot>((resolve) => {
        answer = resolve;
      }),
    );
    const dispatch = vi.fn();

    const { unmount } = renderHook(() => useLocationRefetch(loading, dispatch));
    const [, signal] = fetchMock.mock.calls[0];

    unmount();
    answer({ temp: 1, code: 0, fetchedAt: 4 });
    await act(() => Promise.resolve());

    expect(signal?.aborted).toBe(true);
    expect(dispatch).not.toHaveBeenCalled();
  });
});
