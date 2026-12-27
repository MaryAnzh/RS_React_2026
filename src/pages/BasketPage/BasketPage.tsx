import { Typography } from '~components';
import { ROUTES } from '~constants';
import { useShopStore, selectTotalCount, selectTotalPrice } from '~state';

import { BasketProductCard } from './components';
import * as Style from './styled';

export function BasketPage() {
  const count = useShopStore(selectTotalCount);
  const total = useShopStore(selectTotalPrice);
  const items = useShopStore((s) => s.items);
  const addItem = useShopStore((s) => s.addItem);
  const setQuantity = useShopStore((s) => s.setQuantity);
  const removeItem = useShopStore((s) => s.removeItem);

  const cartItems = Object.values(items);

  return (
    <Style.BasketPAgeWrap>
      <Typography view="heading-md" as="h2">
        {ROUTES.BASKET.name}
      </Typography>
      <Typography view="heading-sm" as="h3">
        Items in your basket {count}. Total: {total} $.
      </Typography>
      <Style.BasketItems>
        {cartItems.map(({ product, quantity }) => (
          <BasketProductCard
            key={product.id}
            product={product}
            quantity={quantity}
            inStock={product.stock - quantity}
            onAdd={() => addItem(product)}
            onRemove={() => setQuantity(product.id, quantity - 1)}
            onDelete={() => removeItem(product.id)}
          />
        ))}
      </Style.BasketItems>
    </Style.BasketPAgeWrap>
  );
}
