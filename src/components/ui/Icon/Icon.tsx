import { ICONS_PICKER } from '~constants';

import type { IconProps } from './types';
import * as S from './styled';

export function Icon({ iconName, ...rest }: IconProps) {
  return <S.Icon as={ICONS_PICKER[iconName]} {...rest} />;
}
