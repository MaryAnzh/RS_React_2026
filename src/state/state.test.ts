import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getProducts } from '~api';
import { useShopStore } from './state';
import type { ProductType } from '../types/api';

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

describe('loadProducts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useShopStore.setState({
      products: [],
      productsStatus: 'idle',
      productsError: null,
      items: {},
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('assigns random stock from 2 to 10 on load', async () => {
    vi.spyOn(Math, 'random').mockReturnValueOnce(0).mockReturnValueOnce(0.999);
    vi.mocked(getProducts).mockResolvedValue({
      status: 'success',
      data: [sampleProduct, { ...sampleProduct, id: 2 }],
    });

    await useShopStore.getState().loadProducts();

    expect(useShopStore.getState().products.map((p) => p.stock)).toEqual([2, 10]);
  });

  it('does not add an item beyond its stock', () => {
    const product = { ...sampleProduct, stock: 2 };
    const { addItem } = useShopStore.getState();

    addItem(product);
    addItem(product);
    addItem(product);

    expect(useShopStore.getState().items[product.id].quantity).toBe(2);
  });
});
