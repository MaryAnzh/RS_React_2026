import type { ProductType } from '~types';

export type ProductCardProps = {
  product: ProductType;
  inStock: number;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
};
