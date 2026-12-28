import { describe, expect, it } from 'vitest';

import { selectTotalCount, selectTotalItemPrice, selectTotalPrice, useShopStore } from '../state';
import type { ShopProduct } from '../types';

const first: ShopProduct = {
  id: 1,
  title: 'Backpack',
  description: 'First product',
  category: 'accessories',
  image: 'https://example.com/1.png',
  price: 10.25,
  rating: { rate: 4, count: 10 },
  stock: 5,
};

const second: ShopProduct = {
  ...first,
  id: 2,
  title: 'Shirt',
  price: 3.5,
};

describe('cart selectors', () => {
  it('returns zero for an empty cart', () => {
    const state = { ...useShopStore.getState(), items: {} };

    expect(selectTotalCount(state)).toBe(0);
    expect(selectTotalPrice(state)).toBe('0.00');
    expect(selectTotalItemPrice(state, 1)).toBe(0);
  });

  it('calculates count, total and individual item price', () => {
    const state = {
      ...useShopStore.getState(),
      items: {
        1: { product: first, quantity: 2 },
        2: { product: second, quantity: 3 },
      },
    };

    expect(selectTotalCount(state)).toBe(5);
    expect(selectTotalPrice(state)).toBe('31.00');
    expect(selectTotalItemPrice(state, 1)).toBe('20.50');
    expect(selectTotalItemPrice(state, 999)).toBe(0);
  });
});
