import type { ComponentPropsWithoutRef } from 'react';

export type InputProps = Omit<ComponentPropsWithoutRef<'input'>, 'value' | 'onChange' | 'id'> & {
  id: string;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
};
