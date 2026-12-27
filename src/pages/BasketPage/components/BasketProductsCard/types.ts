import type { ProductType } from '~types';

export type BasketProductCardProps = {
  product: ProductType;
  inStock: number;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
  onDelete: () => void;
};
