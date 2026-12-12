import type { ButtonHTMLAttributes } from 'react';
import type { ButtonColorVariantType, ElementSizeType, IconPickerType } from '~types';

export type ButtonStyleProps = {
  colorVariant?: ButtonColorVariantType;
  size?: ElementSizeType;
  buttonWidth?: 'auto' | 'fit-content' | `${number}px`;
};

export type ButtonProps = ButtonStyleProps & {
  text?: string;
  iconName?: IconPickerType;
} & ButtonHTMLAttributes<HTMLButtonElement>;
