import type { HTMLAttributes } from 'react';

export type QuantityControlProps = {
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
} & HTMLAttributes<HTMLDivElement>;
