import { MD } from '~constants';

import { Typography } from '../Typography';
import { Icon } from '../Icon';

import { BUTTON_TEXT_SIZE } from './constants';
import type { ButtonProps } from './types';
import * as S from './styled';

export function Button({ size = MD, text, iconName, ...rest }: ButtonProps) {
  return (
    <S.ButtonWrap size={size} {...rest}>
      {iconName && <Icon iconName={iconName} />}
      {text && (
        <Typography as="span" view={BUTTON_TEXT_SIZE[size]}>
          {text}
        </Typography>
      )}
    </S.ButtonWrap>
  );
}
