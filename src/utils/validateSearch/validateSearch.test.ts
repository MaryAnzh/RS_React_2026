import { describe, expect, it } from 'vitest';
import { validateCatalogSearch } from './validateSearch';

describe('validateCatalogSearch', () => {
  it('keeps a page number and a non-empty name', () => {
    expect(validateCatalogSearch({ page: '2', name: 'rick' })).toEqual({
      page: 2,
      name: 'rick',
    });
  });

  it('drops an empty name', () => {
    expect(validateCatalogSearch({ name: '' }).name).toBeUndefined();
  });

  it('drops a name that is not a string', () => {
    expect(validateCatalogSearch({ name: 5 }).name).toBeUndefined();
  });
});
