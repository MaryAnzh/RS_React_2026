import type { ButtonHTMLAttributes } from 'react';
import type { ButtonColorVariantType, ElementSizeType, IconPickerType } from '~types';

export type ButtonStyleProps = {
  colorVariant?: ButtonColorVariantType;
  size?: ElementSizeType;
  buttonWidth?: 'auto' | 'fit-content' | `${number}px`;
  rotate?: number;
  IconButton?: boolean;
  blocked?: boolean;
};

export type ButtonProps = ButtonStyleProps & {
  text?: string;
  iconName?: IconPickerType;
  linkTo?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;
