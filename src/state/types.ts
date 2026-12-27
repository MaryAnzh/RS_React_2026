import type { ProductType } from '~types';

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';
export type ShopProduct = ProductType & { stock: number };
export type CartItem = { product: ShopProduct; quantity: number };

export type ShopState = {
  products: ShopProduct[];
  productsStatus: RequestStatus;
  productsError: string | null;
  loadProducts: () => Promise<void>;

  items: Record<number, CartItem>;
  addItem: (product: ShopProduct) => void;
  removeItem: (id: number) => void;
  setQuantity: (id: number, quantity: number) => void;
};
