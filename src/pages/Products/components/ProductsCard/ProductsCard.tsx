import { Button, Typography } from '~components';
import type { ProductType } from '~types';
import * as Style from './styled';

type ProductCardProps = {
  product: ProductType;
  onAddToCart: () => void;
};

export function ProductCard({
  product: { id, title, description, price, image },
  onAddToCart,
}: ProductCardProps) {
  return (
    <Style.ProductsCardWrap>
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
      <Button iconName="basket" colorVariant="ACCENT" text="Add to Cart" onClick={onAddToCart} />
    </Style.ProductsCardWrap>
  );
}
