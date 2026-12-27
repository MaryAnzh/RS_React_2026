import type { HTMLAttributes } from 'react';
import { Icon, Typography } from '../ui';
import * as Style from './styled';

export function Basket(rest: HTMLAttributes<HTMLDivElement>) {
  return (
    <Style.BasketWrap {...rest}>
      <Style.IconWrap>
        <Icon iconName="basket" />
        <Style.BasketCount view="body-sm">0</Style.BasketCount>
      </Style.IconWrap>
      <Typography view="body-sm">{0} $</Typography>
    </Style.BasketWrap>
  );
}
