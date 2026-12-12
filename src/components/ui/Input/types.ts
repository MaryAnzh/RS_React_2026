import type { ComponentPropsWithoutRef } from 'react';

export type InputProps = Omit<
  ComponentPropsWithoutRef<'input'>,
  'value' | 'onChange' | 'id' | 'children'
> & {
  id: string;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
};
