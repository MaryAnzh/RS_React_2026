import { MD } from '~constants';

import { Typography } from '../Typography';
import { Icon } from '../Icon';

import { BUTTON_TEXT_SIZE } from './constants';
import type { ButtonProps } from './types';
import * as Style from './styled';

export function Button({ size = MD, text, iconName, ...rest }: ButtonProps) {
  return (
    <Style.ButtonWrap {...rest} size={size}>
      {iconName && <Icon iconName={iconName} />}
      {text && (
        <Typography as="span" view={BUTTON_TEXT_SIZE[size]}>
          {text}
        </Typography>
      )}
    </Style.ButtonWrap>
  );
}
