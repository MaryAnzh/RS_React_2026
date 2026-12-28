import { MD } from '~constants';

import { Typography } from '../Typography';
import { Icon } from '../Icon';

import { BUTTON_TEXT_SIZE } from './constants';
import type { ButtonProps } from './types';
import * as Style from './styled';
import { Link } from '@tanstack/react-router';

export function Button({ size = MD, text, iconName, linkTo, ...rest }: ButtonProps) {
  return (
    <Style.ButtonWrap as={linkTo ? 'div' : 'button'} {...rest} size={size}>
      {linkTo && <Link to={linkTo} />}
      {iconName && <Icon iconName={iconName} />}
      {text && (
        <Typography as="span" view={BUTTON_TEXT_SIZE[size]}>
          {text}
        </Typography>
      )}
    </Style.ButtonWrap>
  );
}
