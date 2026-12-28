import type { NoticeType, ProductType } from '~types';

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';
export type ShopProduct = ProductType & { stock: number };
export type CartItem = { product: ShopProduct; quantity: number };

export type CartItemType = Record<number, CartItem>;
export type CartNoticesType = Record<number, NoticeType>;

export type ShopState = {
  products: ShopProduct[];
  productsStatus: RequestStatus;
  productsError: string | null;
  loadProducts: () => Promise<void>;

  items: CartItemType;
  cartNotices: CartNoticesType;

  addItem: (product: ShopProduct) => void;
  removeItem: (id: number) => void;
  setQuantity: (id: number, quantity: number) => void;
};
