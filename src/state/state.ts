export const themes = 'themes';
import { create } from 'zustand';
import { getProducts } from '~api';
import type { ProductType } from '~types';

export type CartItem = { product: ProductType; quantity: number };
export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';

type ShopState = {
  products: ProductType[];
  productsStatus: RequestStatus;
  productsError: string | null;
  loadProducts: () => Promise<void>;

  items: Record<number, CartItem>;
  addItem: (product: ProductType) => void;
  removeItem: (id: number) => void;
  setQuantity: (id: number, quantity: number) => void;
};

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
      set({ products: response.data, productsStatus: 'success' });
    } else {
      set({ productsStatus: 'error', productsError: response.error });
    }
  },

  items: {},
  addItem: (product) =>
    set((state) => ({
      items: {
        ...state.items,
        [product.id]: {
          product,
          quantity: (state.items[product.id]?.quantity ?? 0) + 1,
        },
      },
    })),
  removeItem: (id) => set((state) => ({ items: withoutItem(state.items, id) })),
  setQuantity: (id, quantity) =>
    set((state) => {
      if (!state.items[id] || !Number.isInteger(quantity) || quantity < 0) return state;
      if (quantity === 0) return { items: withoutItem(state.items, id) };
      return {
        items: { ...state.items, [id]: { ...state.items[id], quantity } },
      };
    }),
}));

export const selectTotalCount = (s: ShopState) =>
  Object.values(s.items).reduce((sum, item) => sum + item.quantity, 0);

export const selectTotalPrice = (s: ShopState) =>
  Object.values(s.items).reduce((sum, item) => sum + item.product.price * item.quantity, 0);
