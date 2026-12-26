import { describe, expect, it } from 'vitest';
import { validateProductsQuery } from './validateProductsQuery';
import * as DICT from '~constants';

const categoryTest = 'toys';
describe('validateProductsQuery', () => {
  it('keeps a valid limit, sort and category', () => {
    expect(
      validateProductsQuery({
        limit: '5',
        sort: DICT.DISC,
        category: categoryTest,
      }),
    ).toEqual({ limit: 5, sort: DICT.DISC, category: categoryTest });
  });

  it.each([
    ['zero', '0'],
    ['a negative number', '-3'],
    ['a fraction', '2.5'],
    ['a non-numeric string', 'abc'],
    ['an empty string', ''],
  ])('drops limit for %s', (_, limit) => {
    expect(validateProductsQuery({ limit }).limit).toBeUndefined();
  });

  it('drops a sort value other than asc or desc', () => {
    expect(validateProductsQuery({ sort: DICT.DISC.toUpperCase() }).sort).toBeUndefined();
  });

  it.each(['', '   '])('drops a blank category %j', (category) => {
    expect(validateProductsQuery({ category }).category).toBeUndefined();
  });

  it('drops a category that is not a string', () => {
    expect(validateProductsQuery({ category: 5 }).category).toBeUndefined();
  });
});
