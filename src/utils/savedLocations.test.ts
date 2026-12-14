import { describe, expect, it } from 'vitest';

import { isSavedLocationList } from './savedLocations';

const valid = {
  id: '52.52,13.41',
  name: 'Berlin',
  latitude: 52.52,
  longitude: 13.41,
  units: 'metric',
  status: 'success',
  weather: { temp: 12, code: 3, fetchedAt: 1 },
};

describe('isSavedLocationList', () => {
  it('accepts a complete saved location', () => {
    expect(isSavedLocationList([valid])).toBe(true);
  });

  it('rejects an item with a missing or wrong field', () => {
    expect(isSavedLocationList([{ ...valid, name: undefined }])).toBe(false);
    expect(isSavedLocationList([{ ...valid, units: 'kelvin' }])).toBe(false);
    expect(isSavedLocationList([{ ...valid, status: 'unknown' }])).toBe(false);
    expect(isSavedLocationList([{ ...valid, weather: { temp: 1 } }])).toBe(false);
  });
});
