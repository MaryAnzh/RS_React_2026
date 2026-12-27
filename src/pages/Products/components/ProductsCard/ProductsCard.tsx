import { Button, QuantityControl, Typography } from '~components';

import type { ProductCardProps } from './types';
import * as Style from './styled';

export function ProductCard({
  product: { id, title, description, price, image },
  quantity,
  onAdd,
  onRemove,
  inStock,
}: ProductCardProps) {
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
      <Button colorVariant="PRIMARY" text="Detail" linkTo={`/products/${id}`} />
      {quantity > 0 ? (
        <QuantityControl
          disabled={!inStock}
          quantity={quantity}
          onAdd={onAdd}
          onRemove={onRemove}
        />
      ) : (
        <Button iconName="basket" colorVariant="ACCENT" text="Add to Cart" onClick={onAdd} />
      )}
    </Style.ProductsCardWrap>
  );
}
