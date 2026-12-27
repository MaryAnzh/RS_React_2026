import { create } from 'zustand';
import { getProducts } from '~api';
import type { CartItem, ShopState } from './types';
import { randomStock } from '~utils';

const withoutItem = (items: Record<number, CartItem>, id: number) => {
  const next = { ...items };
  delete next[id];
  return next;
};

export const useShopStore = create<ShopState>()((set, get) => ({
  products: [],
  productsStatus: 'idle',
  productsError: null,
  loadProducts: async () => {
    const { productsStatus } = get();
    if (productsStatus === 'loading' || productsStatus === 'success') return;
    set({ productsStatus: 'loading', productsError: null });
    const response = await getProducts();
    if (response.status === 'success') {
      set({
        products: response.data.map((product) => ({
          ...product,
          stock: randomStock(),
        })),
        productsStatus: 'success',
      });
    } else {
      set({ productsStatus: 'error', productsError: response.error });
    }
  },

  items: {},
  addItem: (product) =>
    set((state) => {
      const quantity = state.items[product.id]?.quantity ?? 0;
      if (quantity >= product.stock) return state;
      return {
        items: {
          ...state.items,
          [product.id]: { product, quantity: quantity + 1 },
        },
      };
    }),
  removeItem: (id) => set((state) => ({ items: withoutItem(state.items, id) })),
  setQuantity: (id, quantity) =>
    set((state) => {
      const item = state.items[id];
      if (!item || !Number.isInteger(quantity) || quantity < 0 || quantity > item.product.stock)
        return state;
      if (quantity === 0) return { items: withoutItem(state.items, id) };
      return { items: { ...state.items, [id]: { ...item, quantity } } };
    }),
}));

export const selectTotalCount = (s: ShopState) =>
  Object.values(s.items).reduce((sum, item) => sum + item.quantity, 0);

export const selectTotalPrice = (s: ShopState) =>
  Object.values(s.items).reduce((sum, item) => sum + item.product.price * item.quantity, 0);
