import type { HTMLAttributes } from 'react';

export type QuantityControlProps = {
  quantity: number;
  disabled?: boolean;
  disableDecrease?: boolean;
  onAdd: () => void;
  onRemove: () => void;
} & HTMLAttributes<HTMLDivElement>;
