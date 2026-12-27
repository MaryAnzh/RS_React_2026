import type { BasketProductCardProps } from './types';
import * as Style from './styled';

export function BasketProductCard({
  product: { title, description, price, image },
  quantity,
  onAdd,
  onRemove,
  onDelete,
  inStock,
}: BasketProductCardProps) {
  return (
    <Style.ProductsCardWrap>
      <Style.CardImage src={image} alt={title} />
      <Style.ProductTitle view="heading-sm" as="h3" maxLines={2}>
        {title}
      </Style.ProductTitle>
      <Style.StockTag view="body-sm" as="span">
        <span>{inStock}</span>
        In Stock
      </Style.StockTag>
      <Style.ProductDescription view="body-md" as="p" maxLines={4}>
        {description}
      </Style.ProductDescription>
      <Style.ProductPrice view="body-lg" as="span">
        Price: $ {price.toFixed(2)}. Total: $ {(price * quantity).toFixed(2)}
      </Style.ProductPrice>

      <Style.Controls disabled={!inStock} quantity={quantity} onAdd={onAdd} onRemove={onRemove} />
      <Style.DeleteButton
        iconName="trash"
        IconButton
        colorVariant="ACCENT"
        aria-label="Remove from cart"
        onClick={onDelete}
      />
    </Style.ProductsCardWrap>
  );
}
