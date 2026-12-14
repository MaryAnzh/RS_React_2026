import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { APP_TITLE, SAVED_LOCATIONS_KEY } from '~constants';
import { App } from './App';

const respond = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const BERLIN = {
  results: [{ name: 'Berlin', latitude: 52.52, longitude: 13.41 }],
};
const PARIS = {
  results: [{ name: 'Paris', latitude: 48.85, longitude: 2.35 }],
};
const FORECAST = { current: { temperature_2m: 12.4, weather_code: 3 } };

const mockNetwork = (geocode: (signal?: AbortSignal | null) => Promise<Response>) =>
  vi
    .spyOn(globalThis, 'fetch')
    .mockImplementation((input, init) =>
      String(input).includes('geocoding')
        ? geocode(init?.signal)
        : Promise.resolve(respond(FORECAST)),
    );

const deferred = <T,>() => {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((r) => {
    resolve = r;
  });
  return { promise, resolve };
};

const abortable = (promise: Promise<Response>, signal?: AbortSignal | null) =>
  new Promise<Response>((resolve, reject) => {
    signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
    promise.then(resolve, reject);
  });

const flush = () =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, 0);
  });

const submitCity = async (user: ReturnType<typeof userEvent.setup>, city: string) => {
  const input = screen.getByRole('textbox', { name: 'City' });
  await user.clear(input);
  await user.type(input, city);
  await user.click(screen.getByRole('button', { name: 'Search' }));
};

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(console, 'error');
});

afterEach(() => {
  expect(console.error).not.toHaveBeenCalled();
  vi.restoreAllMocks();
});

describe('App', () => {
  it('renders the app title as the main heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: APP_TITLE })).toBeInTheDocument();
  });

  it('renders the search form', () => {
    render(<App />);
    expect(screen.getByRole('textbox', { name: 'City' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Units' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
  });
});

describe('search', () => {
  it('shows loading, then the weather card', async () => {
    const user = userEvent.setup();
    const berlin = deferred<Response>();
    mockNetwork(() => berlin.promise);
    render(<App />);

    await submitCity(user, 'Berlin');
    expect(screen.getByRole('status')).toHaveTextContent('Loading…');

    berlin.resolve(respond(BERLIN));
    expect(await screen.findByText('Berlin')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('shows an error and clears it on the next successful search', async () => {
    const user = userEvent.setup();
    mockNetwork(vi.fn().mockResolvedValueOnce(respond({})).mockResolvedValueOnce(respond(BERLIN)));
    render(<App />);

    await submitCity(user, 'Nowhere');
    expect(await screen.findByRole('alert')).toHaveTextContent('City not found');

    await submitCity(user, 'Berlin');
    expect(await screen.findByText('Berlin')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

describe('stale search', () => {
  it('ignores the answer of a search that was replaced', async () => {
    const user = userEvent.setup();
    const berlin = deferred<Response>();
    const fetchMock = mockNetwork(
      vi
        .fn()
        .mockImplementationOnce((signal?: AbortSignal | null) => abortable(berlin.promise, signal))
        .mockResolvedValueOnce(respond(PARIS)),
    );
    render(<App />);

    await submitCity(user, 'Berlin');
    await submitCity(user, 'Paris');
    expect(await screen.findByText('Paris')).toBeInTheDocument();

    berlin.resolve(respond(BERLIN));
    await flush();

    expect(screen.queryByText('Berlin')).not.toBeInTheDocument();
    const forecastCalls = fetchMock.mock.calls.filter(([url]) => String(url).includes('forecast'));
    expect(forecastCalls).toHaveLength(1);
  });
});

describe('saved locations', () => {
  it('saves a found place and removes it from the list', async () => {
    const user = userEvent.setup();
    mockNetwork(() => Promise.resolve(respond(BERLIN)));
    render(<App />);

    await submitCity(user, 'Berlin');
    await user.click(await screen.findByRole('button', { name: 'Save' }));
    expect(screen.getByRole('button', { name: 'Remove Berlin' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Remove Berlin' }));
    expect(screen.queryByRole('button', { name: 'Remove Berlin' })).not.toBeInTheDocument();
    expect(screen.getByText('No saved locations yet.')).toBeInTheDocument();
  });

  it('keeps one entry when the same place is saved in other units', async () => {
    const user = userEvent.setup();
    mockNetwork(() => Promise.resolve(respond(BERLIN)));
    render(<App />);

    await submitCity(user, 'Berlin');
    await user.click(await screen.findByRole('button', { name: 'Save' }));

    await user.selectOptions(screen.getByRole('combobox', { name: 'Units' }), 'imperial');
    await submitCity(user, 'Berlin');

    expect(await screen.findByRole('button', { name: 'Already saved' })).toBeDisabled();
    expect(screen.getAllByRole('button', { name: 'Remove Berlin' })).toHaveLength(1);
  });
});

describe('refetch saved location', () => {
  it('re-fetches a saved location with a second forecast request', async () => {
    const user = userEvent.setup();
    const fetchMock = mockNetwork(() => Promise.resolve(respond(BERLIN)));
    render(<App />);

    await submitCity(user, 'Berlin');
    await user.click(await screen.findByRole('button', { name: 'Save' }));
    await user.click(screen.getByRole('button', { name: 'Refetch Berlin' }));

    await waitFor(() => {
      const forecastCalls = fetchMock.mock.calls.filter(([url]) =>
        String(url).includes('forecast'),
      );
      expect(forecastCalls).toHaveLength(2);
    });
  });
});

describe('saved locations persistence', () => {
  it('keeps saved locations after a reload', async () => {
    const user = userEvent.setup();
    mockNetwork(() => Promise.resolve(respond(BERLIN)));

    const first = render(<App />);
    await submitCity(user, 'Berlin');
    await user.click(await screen.findByRole('button', { name: 'Save' }));
    first.unmount();

    render(<App />);
    expect(await screen.findByText('Berlin')).toBeInTheDocument();
  });

  it('requests the forecast again when a location was loading at reload', async () => {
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
    const fetchMock = mockNetwork(() => Promise.resolve(respond(BERLIN)));

    render(<App />);

    await waitFor(() => {
      const forecastCalls = fetchMock.mock.calls.filter(([url]) =>
        String(url).includes('forecast'),
      );
      expect(forecastCalls).toHaveLength(1);
    });
    expect(await screen.findByRole('button', { name: 'Refetch Berlin' })).toBeInTheDocument();
  });
});
