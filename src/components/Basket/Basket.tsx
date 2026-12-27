import type { HTMLAttributes } from 'react';
import { useShopStore, selectTotalCount, selectTotalPrice } from '~state';

import { Icon } from '../ui';
import * as Style from './styled';

export function Basket(rest: HTMLAttributes<HTMLDivElement>) {
  const count = useShopStore(selectTotalCount);
  const total = useShopStore(selectTotalPrice);

  return (
    <Style.BasketWrap {...rest}>
      <Style.IconWrap>
        <Icon iconName="basket" />
        <Style.BasketCount view="body-sm">{count}</Style.BasketCount>
      </Style.IconWrap>
      <Style.BasketPrice view="body-sm">{total.toFixed(2)} $</Style.BasketPrice>
    </Style.BasketWrap>
  );
}
