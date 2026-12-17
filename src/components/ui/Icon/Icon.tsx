import { ICONS_PICKER } from '~constants';

import type { IconProps } from './types';
import * as S from './styled';
import { ICONS_SIZE } from './constants';

export function Icon({ iconName, iconSize, size, ...rest }: IconProps) {
  return (
    <S.Icon size={iconSize ? ICONS_SIZE[iconSize] : size} {...rest}>
      <S.Svg as={ICONS_PICKER[iconName]} />
    </S.Icon>
  );
}
