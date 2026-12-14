import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StrictMode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { APP_TITLE } from '~constants';
import { App } from './App';
import {
  BERLIN,
  deferred,
  FORECAST,
  flush,
  mockNetwork,
  respond,
  setupAppTestEnv,
  storeLoadingBerlin,
  submitCity,
} from './test-utils/appHelpers';
setupAppTestEnv();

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

describe('abort behavior', () => {
  it('does not start a second search while one is loading', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn<typeof fetch>(() => new Promise<Response>(() => {}));
    vi.stubGlobal('fetch', fetchMock);
    render(<App />);
    await submitCity(user, 'Berlin');
    await user.type(screen.getByRole('textbox', { name: 'City' }), 'Paris{Enter}');
    expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it('aborts a pending search on unmount', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn<typeof fetch>(() => new Promise<Response>(() => {}));
    vi.stubGlobal('fetch', fetchMock);
    const { unmount } = render(<App />);
    await submitCity(user, 'Berlin');
    const signal = fetchMock.mock.calls[0][1]?.signal;
    unmount();
    expect(signal?.aborted).toBe(true);
  });
  it('drops a late search answer after unmount', async () => {
    const user = userEvent.setup();
    const berlin = deferred<Response>();
    const fetchMock = mockNetwork(() => berlin.promise);
    const { unmount } = render(<App />);
    await submitCity(user, 'Berlin');
    unmount();
    berlin.resolve(respond(BERLIN));
    await flush();
    const forecastCalls = fetchMock.mock.calls.filter(([url]) => String(url).includes('forecast'));
    expect(forecastCalls.every(([, init]) => init?.signal?.aborted)).toBe(true);
  });
});
describe('abort behavior_2', () => {
  it('drops a late search answer after unmount', async () => {
    const user = userEvent.setup();
    const berlin = deferred<Response>();
    const fetchMock = mockNetwork(() => berlin.promise);
    const { unmount } = render(<App />);
    await submitCity(user, 'Berlin');
    unmount();
    berlin.resolve(respond(BERLIN));
    await flush();
    const forecastCalls = fetchMock.mock.calls.filter(([url]) => String(url).includes('forecast'));
    expect(forecastCalls).toHaveLength(1);
    expect(forecastCalls[0][1]?.signal?.aborted).toBe(true);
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

  it('does not send another forecast request when Refetch is clicked again while loading', async () => {
    const user = userEvent.setup();
    const fetchMock = mockNetwork(() => Promise.resolve(respond(BERLIN)));
    render(<App />);
    await submitCity(user, 'Berlin');
    await user.click(await screen.findByRole('button', { name: 'Save' }));

    fetchMock.mockImplementation(() => new Promise<Response>(() => {}));
    const refetch = screen.getByRole('button', { name: 'Refetch Berlin' });
    await user.click(refetch);
    fireEvent.click(refetch);

    expect(refetch).toBeDisabled();
    const forecastCalls = fetchMock.mock.calls.filter(([url]) => String(url).includes('forecast'));
    expect(forecastCalls).toHaveLength(2);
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
});

describe('restored loading location', () => {
  it('requests the forecast again when a location was loading at reload', async () => {
    storeLoadingBerlin();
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

  it('applies only the second request of a restored loading location in StrictMode', async () => {
    storeLoadingBerlin();
    const first = deferred<Response>();
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockImplementationOnce(() => first.promise)
      .mockImplementation(() => Promise.resolve(respond(FORECAST)));

    render(
      <StrictMode>
        <App />
      </StrictMode>,
    );

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    expect(await screen.findByText(/12/u)).toBeInTheDocument();

    first.resolve(respond({ current: { temperature_2m: 1, weather_code: 3 } }));
    await flush();
    expect(screen.getByText(/12/u)).toBeInTheDocument();
  });
});
