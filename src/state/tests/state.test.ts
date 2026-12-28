import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getProducts } from '~api';
import type { ProductType } from '~types';

import { useShopStore } from '../state';

vi.mock('~api', () => ({ getProducts: vi.fn() }));

const sampleProduct: ProductType = {
  id: 1,
  title: 'Backpack',
  price: 109.95,
  description: 'Your perfect pack',
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/1.png',
  rating: { rate: 3.9, count: 120 },
};

beforeEach(() => {
  vi.clearAllMocks();
  useShopStore.setState({
    products: [],
    productsStatus: 'idle',
    productsError: null,
    items: {},
    cartNotices: {},
  });
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('loadProducts, stock management', () => {
  it('assigns random stock from 2 to 10 on load', async () => {
    vi.spyOn(Math, 'random').mockReturnValueOnce(0).mockReturnValueOnce(0.999);
    vi.mocked(getProducts).mockResolvedValue({
      status: 'success',
      data: [sampleProduct, { ...sampleProduct, id: 2 }],
    });

    await useShopStore.getState().loadProducts();

    expect(
      useShopStore.getState().products.map((p: ProductType & { stock: number }) => p.stock),
    ).toEqual([2, 10]);
  });

  it('does not add an item beyond its stock', () => {
    const product = { ...sampleProduct, stock: 2 };
    useShopStore.setState({ products: [product], productsStatus: 'success' });
    const { addItem } = useShopStore.getState();

    addItem(product);
    addItem(product);
    addItem(product);

    expect(useShopStore.getState().items[product.id].quantity).toBe(2);
  });
});

describe('loadProducts, persisted state', () => {
  it('restores persisted items and reconciles quantity and product changes', async () => {
    const oldProduct = { ...sampleProduct, stock: 10 };
    useShopStore.setState({
      items: {
        1: { product: oldProduct, quantity: 5 },
        2: { product: { ...oldProduct, id: 2 }, quantity: 1 },
      },
    });
    const saved = localStorage.getItem('shop-cart');

    if (saved === null) {
      throw new Error('Cart was not saved to localStorage');
    }

    useShopStore.setState({ items: {} });
    localStorage.setItem('shop-cart', saved);
    await useShopStore.persist.rehydrate();

    vi.spyOn(Math, 'random').mockReturnValue(0);
    vi.mocked(getProducts).mockResolvedValue({
      status: 'success',
      data: [
        {
          ...sampleProduct,
          title: 'Updated',
          description: 'Updated description',
          price: 99,
        },
      ],
    });
    await useShopStore.getState().loadProducts();

    const { items, cartNotices } = useShopStore.getState();
    expect(items[1].quantity).toBe(2);
    expect(items[1].product.title).toBe('Updated');
    expect(items[1].product.price).toBe(99);
    expect(cartNotices[1]).toMatchObject({
      quantityChanged: true,
      titleChanged: true,
      descriptionChanged: true,
      priceChanged: true,
    });
    expect(items[2].quantity).toBe(1);
    expect(cartNotices[2].unavailable).toBe(true);
  });
});

describe('loadProducts, error handling', () => {
  it('keeps the cart and blocks changes when products fail to load', async () => {
    const product = { ...sampleProduct, stock: 3 };
    useShopStore.setState({ items: { 1: { product, quantity: 1 } } });
    vi.mocked(getProducts).mockResolvedValue({
      status: 'error',
      error: 'Network error',
    });
    await useShopStore.getState().loadProducts();

    const state = useShopStore.getState();
    state.addItem(product);
    state.setQuantity(1, 0);
    state.removeItem(1);
    expect(useShopStore.getState().items[1].quantity).toBe(1);
    expect(useShopStore.getState().productsError).toBe('Network error');
  });
});
