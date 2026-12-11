import type { HTMLAttributes } from 'react';
import type { ElementSizeType, IconPickerType } from '~types';

export type IconProps = {
  iconName: IconPickerType;
  iconSize?: ElementSizeType;
  rotate?: number;
  size?: number;
  width?: number;
} & HTMLAttributes<HTMLOrSVGElement>;
