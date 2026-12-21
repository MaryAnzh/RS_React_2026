import { describe, expect, it } from 'vitest';
import { validateCatalogSearch } from './validateSearch';

describe('validateCatalogSearch', () => {
  it('keeps a page number and a non-empty search', () => {
    expect(validateCatalogSearch({ page: '2', search: 'rick' })).toEqual({
      page: 2,
      search: 'rick',
    });
  });

  it('drops an empty name', () => {
    expect(validateCatalogSearch({ search: '' }).search).toBeUndefined();
  });

  it('drops a name that is not a string', () => {
    expect(validateCatalogSearch({ search: 5 }).search).toBeUndefined();
  });
});
