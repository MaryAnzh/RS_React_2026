import { Alert, Typography } from '~components';
import { ROUTES, EMPTY_BASKET } from '~constants';
import { useShopStore, selectTotalCount, selectTotalPrice } from '~state';

import { BasketProductCard } from './components';
import * as Style from './styled';

function BasketPageHeader() {
  return (
    <Typography view="heading-md" as="h2">
      {ROUTES.BASKET.name}
    </Typography>
  );
}

function AlertMessage({
  productsStatus,
  productsError,
  loadProducts,
}: {
  productsStatus: string;
  productsError: string | null;
  loadProducts: () => void;
}) {
  if (productsStatus === 'success') return null;
  return (
    <Alert
      title="Product availability not verified"
      datatype={
        productsError
          ? `Product availability and prices have not been verified. Cart operations are disabled. ${productsError}`
          : 'Product availability and prices have not been verified. Cart operations are disabled.'
      }
      buttonText="Try again"
      callback={() => void loadProducts()}
      variant="error"
    />
  );
}

export function BasketPage() {
  const count = useShopStore(selectTotalCount);
  const total = useShopStore(selectTotalPrice);
  const items = useShopStore((s) => s.items);
  const cartNotices = useShopStore((s) => s.cartNotices);
  const productsStatus = useShopStore((s) => s.productsStatus);
  const loadProducts = useShopStore((s) => s.loadProducts);
  const addItem = useShopStore((s) => s.addItem);
  const setQuantity = useShopStore((s) => s.setQuantity);
  const removeItem = useShopStore((s) => s.removeItem);
  const productsError = useShopStore((s) => s.productsError);
  const cartItems = Object.values(items);
  return (
    <Style.BasketPageWrap>
      <BasketPageHeader />
      <Typography view="heading-sm" as="h3">
        Items in your basket {count}. Total: {total} $.
      </Typography>
      <AlertMessage
        productsStatus={productsStatus}
        productsError={productsError}
        loadProducts={loadProducts}
      />
      {Object.values(cartNotices).some((notice) => notice.unavailable) && (
        <Typography view="body-md">Totals include unavailable products.</Typography>
      )}
      {cartItems.length > 0 ? (
        <Style.BasketItems>
          {cartItems.map(({ product, quantity }) => (
            <BasketProductCard
              key={product.id}
              product={product}
              quantity={quantity}
              notice={cartNotices[product.id]}
              operationsDisabled={productsStatus !== 'success'}
              inStock={product.stock - quantity}
              onAdd={() => addItem(product)}
              onRemove={() => setQuantity(product.id, quantity - 1)}
              onDelete={() => removeItem(product.id)}
            />
          ))}
        </Style.BasketItems>
      ) : (
        <Typography view="body-md">{EMPTY_BASKET}</Typography>
      )}
    </Style.BasketPageWrap>
  );
}
