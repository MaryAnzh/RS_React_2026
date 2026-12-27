import type { HTMLAttributes } from 'react';

export type QuantityControlProps = {
  quantity: number;
  disabled?: boolean;
  onAdd: () => void;
  onRemove: () => void;
} & HTMLAttributes<HTMLDivElement>;
