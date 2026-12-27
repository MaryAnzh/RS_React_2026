import type { HTMLAttributes } from 'react';
import { useShopStore, selectTotalCount, selectTotalPrice } from '~state';

import { Icon } from '../ui';
import * as Style from './styled';
import { Link } from '@tanstack/react-router';
import { ROUTES } from '~constants';
const {
  BASKET: { path },
} = ROUTES;

export function Basket(rest: HTMLAttributes<HTMLDivElement>) {
  const count = useShopStore(selectTotalCount);
  const total = useShopStore(selectTotalPrice);

  return (
    <Style.BasketWrap {...rest}>
      <Link to={path}>
        <Style.IconWrap>
          <Icon iconName="basket" />
          <Style.BasketCount view="body-sm" as="span">
            {count}
          </Style.BasketCount>
        </Style.IconWrap>
        <Style.BasketPrice view="body-sm" as="span">
          {total.toFixed(2)} $
        </Style.BasketPrice>
      </Link>
    </Style.BasketWrap>
  );
}
