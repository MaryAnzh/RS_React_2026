import { ICONS_PICKER } from '~constants';

import type { IconProps } from './types';
import * as S from './styled';
import { ICONS_SIZE } from './constants';

export function Icon({ iconName, iconSize, size, ariaLabel, ...rest }: IconProps) {
  return (
    <S.Icon
      size={iconSize ? ICONS_SIZE[iconSize] : size}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel ?? undefined}
      {...rest}
    >
      <S.Svg as={ICONS_PICKER[iconName]} aria-hidden="true" focusable="false" />
    </S.Icon>
  );
}
