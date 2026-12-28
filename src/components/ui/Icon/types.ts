import type { HTMLAttributes } from 'react';

import type { LG, MD, SM } from '~constants';
import type { IconPickerType } from '~types';

export type IconProps = {
  iconName: IconPickerType;
  iconSize?: typeof SM | typeof MD | typeof LG;
  rotate?: number;
  size?: number;
  width?: number;
  ariaLabel?: string;
} & Omit<HTMLAttributes<HTMLOrSVGElement>, 'aria-label'>;
