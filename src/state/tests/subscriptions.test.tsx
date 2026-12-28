import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useShopStore } from '../state';
import type { ShopProduct } from '../types';

import { Profiler, type ProfilerOnRenderCallback } from 'react';

const first: ShopProduct = {
  id: 1,
  title: 'Backpack',
  description: 'First product',
  category: 'accessories',
  image: 'https://example.com/1.png',
  price: 100,
  rating: { rate: 4, count: 10 },
  stock: 5,
};

const second: ShopProduct = {
  ...first,
  id: 2,
  title: 'Shirt',
};

function CatalogProbe() {
  const products = useShopStore((state) => state.products);
  return <output aria-label="Catalog size">{products.length}</output>;
}

function FirstItemProbe() {
  const quantity = useShopStore((state) => state.items[first.id]?.quantity ?? 0);
  return <output aria-label="First quantity">{quantity}</output>;
}

function SecondItemProbe() {
  const quantity = useShopStore((state) => state.items[second.id]?.quantity ?? 0);
  return <output aria-label="Second quantity">{quantity}</output>;
}

function resetStore() {
  cleanup();
  useShopStore.setState({
    products: [],
    productsStatus: 'idle',
    productsError: null,
    items: {},
    cartNotices: {},
  });
  localStorage.removeItem('shop-cart');
}

function checkSubscriptions() {
  useShopStore.setState({
    products: [first, second],
    productsStatus: 'success',
    items: {},
    cartNotices: {},
  });

  const catalogCommit = vi.fn<ProfilerOnRenderCallback>();
  const firstCommit = vi.fn<ProfilerOnRenderCallback>();
  const secondCommit = vi.fn<ProfilerOnRenderCallback>();

  render(
    <>
      <Profiler id="catalog" onRender={catalogCommit}>
        <CatalogProbe />
      </Profiler>
      <Profiler id="first" onRender={firstCommit}>
        <FirstItemProbe />
      </Profiler>
      <Profiler id="second" onRender={secondCommit}>
        <SecondItemProbe />
      </Profiler>
    </>,
  );

  const catalogBefore = catalogCommit.mock.calls.length;
  const firstBefore = firstCommit.mock.calls.length;
  const secondBefore = secondCommit.mock.calls.length;

  act(() => {
    useShopStore.getState().addItem(first);
  });

  expect(screen.getByLabelText('First quantity')).toHaveTextContent('1');
  expect(screen.getByLabelText('Second quantity')).toHaveTextContent('0');
  expect(firstCommit.mock.calls.length).toBeGreaterThan(firstBefore);
  expect(catalogCommit.mock.calls.length).toBe(catalogBefore);
  expect(secondCommit.mock.calls.length).toBe(secondBefore);
}

describe('store subscriptions', () => {
  afterEach(resetStore);
  it('updates the changed item without updating unrelated subscribers', checkSubscriptions);
});
