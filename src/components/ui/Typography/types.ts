import type { ElementType } from 'react';
import type { TypographyStyleType } from '~types';

export type TypographyComponentProps = {
  view?: TypographyStyleType;
  fontFamily?: 'main' | 'secondary';
  isRegular?: boolean;
  withoutUppercase?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
  as?: ElementType;
  role?: string;
};
