import { useShopStore } from '~state';

import { ROUTES } from '~constants';
import { Loader, Typography } from '~components';

import { ProductCard } from './components';
import * as Style from './styled';

export function Products() {
  const products = useShopStore((s) => s.products);
  const status = useShopStore(({ productsStatus }) => productsStatus);
  const error = useShopStore(({ productsError }) => productsError);
  const addItem = useShopStore((s) => s.addItem);

  if (status === 'idle' || status === 'loading')
    return (
      <Style.LoaderWrap>
        <Loader />
      </Style.LoaderWrap>
    );
  if (status === 'error') return <p>Error: {error}</p>;

  return (
    <Style.ProductsPageWrap>
      <Typography view="heading-md" as="h2">
        {ROUTES.PRODUCTS.name}
      </Typography>
      <Style.ProductsWrap>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={() => {
              addItem(product);
            }}
          />
        ))}
      </Style.ProductsWrap>
    </Style.ProductsPageWrap>
  );
}
