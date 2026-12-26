import type { ElementType } from 'react';
import type { TYPOGRAPHY_STYLES } from './constants';

export type TypographyStyleType = keyof typeof TYPOGRAPHY_STYLES;

export type TypographyComponentProps = {
  view?: TypographyStyleType;
  fontFamily?: 'main' | 'secondary';
  isRegular?: boolean;
  withoutUppercase?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
  as?: ElementType;
  role?: string;
  maxLines?: number;
};
