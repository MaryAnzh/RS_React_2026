import { describe, expect, it } from 'vitest';
import { isApiError, isCategories, isProduct, isProducts } from './guards';
import type { ProductType } from '~types';

const PRODUCT: ProductType = {
  id: 1,
  title: 'Backpack',
  price: 109.95,
  description: 'Your perfect pack',
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/1.png',
  rating: { rate: 3.9, count: 120 },
};

describe('isProduct', () => {
  it('accepts a complete product', () => {
    expect(isProduct(PRODUCT)).toBe(true);
  });

  it.each([
    ['a non-numeric price', { price: '109.95' }],
    ['a missing title', { title: undefined }],
    ['a rating without count', { rating: { rate: 3.9 } }],
    ['a null rating', { rating: null }],
  ])('rejects a product with %s', (_, patch) => {
    expect(isProduct({ ...PRODUCT, ...patch })).toBe(false);
  });

  it.each([null, 'backpack', 42])('rejects the non-object %j', (value) => {
    expect(isProduct(value)).toBe(false);
  });
});

describe('isProducts', () => {
  it('accepts an empty list', () => {
    expect(isProducts([])).toBe(true);
  });

  it('rejects a list where one item is invalid', () => {
    expect(isProducts([PRODUCT, { id: 2 }])).toBe(false);
  });

  it('rejects a value that is not an array', () => {
    expect(isProducts({ 0: PRODUCT })).toBe(false);
  });
});

describe('isCategories', () => {
  it('accepts a list of strings', () => {
    expect(isCategories(['electronics', 'toys'])).toBe(true);
  });

  it('rejects a list with a non-string item', () => {
    expect(isCategories(['electronics', 1])).toBe(false);
  });
});

describe('isApiError', () => {
  it('accepts an object with an error message', () => {
    expect(isApiError({ error: 'Product not found' })).toBe(true);
  });

  it.each([null, {}, { error: 404 }, 'error'])('rejects %j', (value) => {
    expect(isApiError(value)).toBe(false);
  });
});
