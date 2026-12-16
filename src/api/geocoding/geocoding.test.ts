import { afterEach, describe, expect, it, vi } from 'vitest';
import { geocodeCity } from './geocoding';
import type { RequestErrorKind } from '../request';

const failures: Array<[string, () => Promise<Response>, RequestErrorKind]> = [
  ['network', () => Promise.reject(new TypeError('Failed to fetch')), 'network'],
  ['http', () => Promise.resolve(json({}, 500)), 'http'],
  ['city not found', () => Promise.resolve(json({ generationtime_ms: 0.4 })), 'city-not-found'],
  ['not JSON', () => Promise.resolve(new Response('<html>')), 'bad-json'],
  ['wrong shape', () => Promise.resolve(json({ results: 'oops' })), 'bad-json'],
];

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

describe('geocodeCity', () => {
  afterEach(() => vi.restoreAllMocks());

  it('returns the first match', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      json({
        results: [{ name: 'Berlin', latitude: 52.52, longitude: 13.41, country: 'DE' }],
      }),
    );
    await expect(geocodeCity('Berlin')).resolves.toEqual({
      name: 'Berlin',
      latitude: 52.52,
      longitude: 13.41,
    });
  });

  it.each(failures)('rejects with %s', async (_name, response, kind) => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(response);
    await expect(geocodeCity('Berlin')).rejects.toMatchObject({ kind });
  });
});
