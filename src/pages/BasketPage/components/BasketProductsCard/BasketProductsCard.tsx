import type { BasketProductCardProps } from './types';
import * as Style from './styled';
import { selectTotalItemPrice, useShopStore } from '~state';
import { InfoMessage } from '../InfoMessage';
import type { NoticeType } from '~types';

function PageTitle({ title }: { title: string }) {
  return (
    <Style.ProductTitle view="heading-sm" as="h3" maxLines={2}>
      {title}
    </Style.ProductTitle>
  );
}

function StockTag({ count }: { count: number }) {
  return (
    <Style.StockTag view="body-sm" as="span">
      <span>{count}</span>
      In Stock
    </Style.StockTag>
  );
}

const getNotes = (available: number): Record<keyof NoticeType, string> => ({
  unavailable: 'This product is no longer available.',
  quantityChanged: `Available quantity changed. You can order ${available} items.`,
  titleChanged: 'The product name has changed.',
  descriptionChanged: 'The product description has changed.',
  priceChanged: 'The product price has changed.',
});

function Notice({ notice, available }: { notice: NoticeType; available: number }) {
  return (
    <>
      {Object.entries(getNotes(available)).map(([key, message]) =>
        notice[key as keyof NoticeType] ? <InfoMessage key={key} text={message} /> : null,
      )}
    </>
  );
}

export function BasketProductCard({
  product: { title, description, price, image, id },
  quantity,
  onAdd,
  onRemove,
  onDelete,
  inStock,
  notice,
  operationsDisabled,
}: BasketProductCardProps) {
  const totalPrice = useShopStore((state) => selectTotalItemPrice(state, Number(id)));
  return (
    <Style.ProductsCardWrap>
      <Style.CardImage src={image} alt={title} />
      <PageTitle title={title} />
      {!notice?.unavailable && !operationsDisabled && <StockTag count={inStock} />}
      <Style.ProductDescription view="body-md" as="p" maxLines={6}>
        {description}
      </Style.ProductDescription>
      <Style.ProductPrice view="body-lg" as="span">
        Price: $ {price}. Total: $ {totalPrice}
      </Style.ProductPrice>
      {notice && <Notice notice={notice} available={quantity + inStock} />}{' '}
      <Style.Controls
        disabled={operationsDisabled || !!notice?.unavailable || inStock <= 0}
        disableDecrease={operationsDisabled || !!notice?.unavailable}
        quantity={quantity}
        onAdd={onAdd}
        onRemove={onRemove}
      />
      <Style.DeleteButton
        iconName="trash"
        IconButton
        colorVariant="ACCENT"
        aria-label="Remove from cart"
        disabled={operationsDisabled}
        onClick={onDelete}
      />
    </Style.ProductsCardWrap>
  );
}
