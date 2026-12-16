import { describe, expect, it } from 'vitest';

import type { SavedLocation } from '~types';

import { buildSavedLocation, savedLocationsReducer } from './savedLocations';

const minsk = buildSavedLocation({ name: 'Minsk', latitude: 53.9, longitude: 27.57 }, 'metric', {
  temp: 5,
  code: 3,
  fetchedAt: 1,
});

describe('savedLocationsReducer', () => {
  it('keeps the first saved units for a duplicate', () => {
    const imperial = buildSavedLocation(
      { name: 'Minsk', latitude: 53.9, longitude: 27.57 },
      'imperial',
      { temp: 40, code: 3, fetchedAt: 2 },
    );
    expect(savedLocationsReducer([minsk], { type: 'added', location: imperial })).toEqual([minsk]);
  });

  it('removes a location by id', () => {
    expect(savedLocationsReducer([minsk], { type: 'removed', id: minsk.id })).toEqual([]);
  });

  it('switches to loading and clears the previous error', () => {
    const failed: SavedLocation[] = [{ ...minsk, status: 'error', error: 'boom' }];
    const [next] = savedLocationsReducer(failed, {
      type: 'refetchStarted',
      id: minsk.id,
    });
    expect(next.status).toBe('loading');
    expect(next.error).toBeUndefined();
  });

  it('stores fresh weather on success and the message on failure', () => {
    const weather = { temp: 9, code: 0, fetchedAt: 2 };
    const [ok] = savedLocationsReducer([minsk], {
      type: 'refetchSucceeded',
      id: minsk.id,
      weather,
    });
    expect(ok).toMatchObject({ status: 'success', weather });

    const [bad] = savedLocationsReducer([minsk], {
      type: 'refetchFailed',
      id: minsk.id,
      error: 'nope',
    });
    expect(bad).toMatchObject({ status: 'error', error: 'nope' });
  });

  it('does not mutate the input array', () => {
    const before = [minsk];
    const snapshot = structuredClone(before);
    savedLocationsReducer(before, { type: 'refetchStarted', id: minsk.id });
    expect(before).toEqual(snapshot);
  });
});
