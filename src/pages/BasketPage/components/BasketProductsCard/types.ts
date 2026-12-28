import type { NoticeType, ProductType } from '~types';

export type BasketProductCardProps = {
  product: ProductType;
  inStock: number;
  quantity: number;
  notice?: NoticeType;
  operationsDisabled: boolean;
  onAdd: () => void;
  onRemove: () => void;
  onDelete: () => void;
};
