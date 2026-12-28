import { useShopStore } from '~state';
import { ROUTES } from '~constants';
import { Loader, Typography } from '~components';

import { ProductCard } from './components';
import * as Style from './styled';

function LoaderComponent() {
  return (
    <Style.LoaderWrap>
      <Loader />
    </Style.LoaderWrap>
  );
}

export function Products() {
  const products = useShopStore((s) => s.products);
  const status = useShopStore(({ productsStatus }) => productsStatus);
  const error = useShopStore(({ productsError }) => productsError);
  const items = useShopStore((s) => s.items);
  const addItem = useShopStore((s) => s.addItem);
  const setQuantity = useShopStore((s) => s.setQuantity);

  if (status === 'idle' || status === 'loading') return <LoaderComponent />;
  if (status === 'error') return <p>Error: {error}</p>;

  return (
    <Style.ProductsPageWrap>
      <Typography view="heading-md" as="h2">
        {ROUTES.PRODUCTS.name}
      </Typography>
      <Style.ProductsWrap>
        {products.map((product) => {
          const quantity = items[product.id]?.quantity ?? 0;
          return (
            <ProductCard
              key={product.id}
              product={product}
              quantity={quantity}
              inStock={product.stock - quantity}
              onAdd={() => addItem(product)}
              onRemove={() => setQuantity(product.id, quantity - 1)}
            />
          );
        })}
      </Style.ProductsWrap>
    </Style.ProductsPageWrap>
  );
}
