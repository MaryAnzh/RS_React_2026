import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, vi } from 'vitest';
import { SAVED_LOCATIONS_KEY } from '~constants';

export const respond = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export const BERLIN = {
  results: [{ name: 'Berlin', latitude: 52.52, longitude: 13.41 }],
};

export const FORECAST = { current: { temperature_2m: 12.4, weather_code: 3 } };

export const mockNetwork = (geocode: (signal?: AbortSignal | null) => Promise<Response>) =>
  vi
    .spyOn(globalThis, 'fetch')
    .mockImplementation((input, init) =>
      String(input).includes('geocoding')
        ? geocode(init?.signal)
        : Promise.resolve(respond(FORECAST)),
    );

export const deferred = <T>() => {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((r) => {
    resolve = r;
  });
  return { promise, resolve };
};

export const flush = () =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, 0);
  });

export const submitCity = async (user: ReturnType<typeof userEvent.setup>, city: string) => {
  const input = screen.getByRole('textbox', { name: 'City' });
  await user.clear(input);
  await user.type(input, city);
  await user.click(screen.getByRole('button', { name: 'Search' }));
};

export const storeLoadingBerlin = () =>
  localStorage.setItem(
    SAVED_LOCATIONS_KEY,
    JSON.stringify([
      {
        id: '52.52,13.41',
        name: 'Berlin',
        latitude: 52.52,
        longitude: 13.41,
        units: 'metric',
        status: 'loading',
      },
    ]),
  );

export const setupAppTestEnv = () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(console, 'error');
  });
  afterEach(() => {
    expect(console.error).not.toHaveBeenCalled();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });
};
