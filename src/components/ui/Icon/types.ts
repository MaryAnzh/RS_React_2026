import type { HTMLAttributes } from 'react';
import type { IconPickerType } from '~types';
import type { LG, MD, SM } from '../../../constants/props';

export type IconProps = {
  iconName: IconPickerType;
  iconSize?: typeof SM | typeof MD | typeof LG;
  rotate?: number;
  size?: number;
  width?: number;
} & HTMLAttributes<HTMLOrSVGElement>;
