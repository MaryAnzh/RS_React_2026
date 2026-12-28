import { Button, QuantityControl, Typography } from '~components';

import type { ProductCardProps } from './types';
import * as Style from './styled';
import { useShopStore } from '~state';

function AddButton({ onAdd }: { onAdd: () => void }) {
  return <Button iconName="basket" colorVariant="ACCENT" text="Add to Cart" onClick={onAdd} />;
}

export function ProductCard({
  product: { title, description, price, image, id },
  quantity,
  onAdd,
  onRemove,
  inStock,
}: ProductCardProps) {
  const removeItem = useShopStore((s) => s.removeItem);

  return (
    <Style.ProductsCardWrap>
      <Style.StockTag view="body-sm" as="span">
        <span>{inStock}</span>
        In Stock
      </Style.StockTag>
      <Style.CardImage src={image} alt={title} />
      <Typography view="heading-sm" as="h3" maxLines={2}>
        {title}
      </Typography>
      <Typography view="body-md" as="p" maxLines={4}>
        {description}
      </Typography>
      <Typography view="body-lg" as="span">
        Price: ${price}
      </Typography>
      {quantity > 0 ? (
        <>
          <QuantityControl
            disabled={!inStock}
            quantity={quantity}
            onAdd={onAdd}
            onRemove={onRemove}
          />
          <Button
            iconName="trash"
            IconButton
            colorVariant="ACCENT"
            aria-label="Remove from cart"
            onClick={() => removeItem(id)}
          />
        </>
      ) : (
        <AddButton onAdd={onAdd} />
      )}
    </Style.ProductsCardWrap>
  );
}
