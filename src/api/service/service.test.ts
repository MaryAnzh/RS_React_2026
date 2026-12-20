import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { INVALID_JSON, NETWORK_ERROR, TO_MANY_REQUESTS, UNEXPECTED_RESPONSE } from '~constants';
import { getData } from './service';

const TEST_URL = 'https://example.com/item';
const fetchMock = vi.fn();

const isItem = (value: unknown): value is { id: number } =>
  typeof value === 'object' && value !== null && typeof (value as { id?: unknown }).id === 'number';

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status });

describe('getData', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    fetchMock.mockReset();
  });

  it('returns a network error when fetch rejects', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: 'error',
      error: `${NETWORK_ERROR} or ${TO_MANY_REQUESTS}`,
    });
  });

  it('returns the data when the body passes the guard', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ id: 1 }));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: 'success',
      data: { id: 1 },
    });
  });

  it('returns the API message even when the status is not ok', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ error: 'There is nothing here' }, 404));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: 'error',
      error: 'There is nothing here',
    });
  });

  it('returns the HTTP status when a failed response has no API message', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ id: 1 }, 500));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: 'error',
      error: 'HTTP 500',
    });
  });
});

describe('getData-2', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    fetchMock.mockReset();
  });

  it('returns an invalid JSON error for an ok response with a broken body', async () => {
    fetchMock.mockResolvedValueOnce(new Response('<html>', { status: 200 }));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: 'error',
      error: `${INVALID_JSON} ${TEST_URL}`,
    });
  });

  it('returns the HTTP status for a failed response with a broken body', async () => {
    fetchMock.mockResolvedValueOnce(new Response('<html>', { status: 502 }));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: 'error',
      error: 'HTTP 502',
    });
  });

  it('returns an unexpected response error when the body fails the guard', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ name: 'no id' }));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: 'error',
      error: `${UNEXPECTED_RESPONSE} ${TEST_URL}`,
    });
  });
});
