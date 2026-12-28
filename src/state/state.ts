import { create } from "zustand";
import { persist } from "zustand/middleware";

import { getProducts } from "~api";
import { randomStock } from "~utils";

import type { ShopProduct, ShopState } from "./types";
import { reconcileCart } from "./utils";
import type { PersistOptions } from "zustand/middleware";

const deleteItemFromCart = (state: ShopState, id: number) => {
  const items = { ...state.items };
  const cartNotices = { ...state.cartNotices };

  delete items[id];
  delete cartNotices[id];

  return { items, cartNotices };
};

const addCartItem = (state: ShopState, product: ShopProduct) => {
  if (state.productsStatus !== "success") return state;

  const current = state.products.find((item) => item.id === product.id);
  if (!current) return state;

  const quantity = state.items[product.id]?.quantity ?? 0;
  if (quantity >= current.stock) return state;

  return {
    items: {
      ...state.items,
      [product.id]: { product: current, quantity: quantity + 1 },
    },
  };
};

const updateCartQuantity = (state: ShopState, id: number, quantity: number) => {
  const item = state.items[id];
  const current = state.products.find((product) => product.id === id);

  if (
    state.productsStatus !== "success" ||
    !item ||
    !current ||
    !Number.isInteger(quantity) ||
    quantity < 0 ||
    quantity > current.stock
  ) {
    return state;
  }

  if (quantity === 0) {
    return deleteItemFromCart(state, id);
  }

  return { items: { ...state.items, [id]: { ...item, quantity } } };
};

const localStorageOptions = {
  name: "shop-cart",

  partialize: (state: ShopState) => ({
    items: state.items,
  }),

  onRehydrateStorage: () => (_state, error) => {
    if (error !== undefined) {
      console.error("Failed to restore cart from localStorage:", error);
    }
  },
} satisfies PersistOptions<ShopState, Pick<ShopState, "items">>;

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      products: [],
      productsStatus: "idle",
      productsError: null,
      loadProducts: async () => {
        const { productsStatus } = get();
        if (productsStatus === "loading" || productsStatus === "success")
          return;

        set({ productsStatus: "loading", productsError: null });
        const response = await getProducts();
        if (response.status === "success") {
          const products = response.data.map((product) => ({
            ...product,
            stock: randomStock(),
          }));
          set({
            products,
            ...reconcileCart(get().items, products),
            productsStatus: "success",
          });
        } else {
          set({ productsStatus: "error", productsError: response.error });
        }
      },

      items: {},
      cartNotices: {},

      addItem: (product) => set((state) => addCartItem(state, product)),
      removeItem: (id) =>
        set((state) => {
          if (state.productsStatus !== "success") return state;
          return deleteItemFromCart(state, id);
        }),
      setQuantity: (id, quantity) =>
        set((state) => updateCartQuantity(state, id, quantity)),
    }),
    localStorageOptions,
  ),
);

export const selectTotalCount = (s: ShopState) =>
  Object.values(s.items).reduce((sum, item) => sum + item.quantity, 0);

export const selectTotalPrice = (s: ShopState) =>
  Object.values(s.items)
    .reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    .toFixed(2);

export const selectTotalItemPrice = (s: ShopState, id: number) => {
  const item = s.items[id];
  if (!item) return 0;
  return (item.product.price * item.quantity).toFixed(2);
};
