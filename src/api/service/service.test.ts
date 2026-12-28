import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getData } from './service';
import * as DICT from '~constants';

const TEST_URL = 'https://example.com/item';
const fetchMock = vi.fn();

const isItem = (value: unknown): value is { id: number } =>
  typeof value === 'object' && value !== null && typeof (value as { id?: unknown }).id === 'number';

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status });

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  fetchMock.mockReset();
});

describe('getData', () => {
  it('01: returns a network error when fetch rejects', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: DICT.ERROR,
      error: DICT.NETWORK_ERROR,
    });
  });

  it('02: returns the data when the body passes the guard', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ id: 1 }));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: DICT.SUCCESS,
      data: { id: 1 },
    });
  });

  it('03: returns the API message even when the status is not ok', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ error: DICT.THE_NOTHING_HERE }, 404));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: DICT.ERROR,
      error: DICT.THE_NOTHING_HERE,
    });
  });

  it('04: returns the HTTP status when a failed response has no API message', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ id: 1 }, 500));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: DICT.ERROR,
      error: 'HTTP 500',
    });
  });
});

describe('getData-2', () => {
  it('05: returns an invalid JSON error for an ok response with a broken body', async () => {
    fetchMock.mockResolvedValueOnce(new Response('<html>', { status: 200 }));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: DICT.ERROR,
      error: `${DICT.INVALID_JSON} ${TEST_URL}`,
    });
  });

  it('06: returns the HTTP status for a failed response with a broken body', async () => {
    fetchMock.mockResolvedValueOnce(new Response('<html>', { status: 502 }));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: DICT.ERROR,
      error: 'HTTP 502',
    });
  });

  it('07: returns an unexpected response error when the body fails the guard', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ name: 'no id' }));

    expect(await getData(TEST_URL, isItem)).toEqual({
      status: DICT.ERROR,
      error: `${DICT.UNEXPECTED_RESPONSE} ${TEST_URL}`,
    });
  });
});
