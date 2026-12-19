import { useLoaderData } from '@tanstack/react-router';

import { Typography } from '~components';
import * as Style from './styled';
import { CATALOG, ROUTES } from '~constants';
import { Card } from './components';

export function CatalogPage() {
  const result = useLoaderData({ from: ROUTES.CATALOG.path });

  return (
    <Style.CatalogWrap>
      <Typography as="h2" view="heading-md">
        {CATALOG}
      </Typography>
      <Style.CardsWrap>
        {result.status === 'success' &&
          result.data.results.map((item) => <Card key={item.id} {...item} />)}
      </Style.CardsWrap>
    </Style.CatalogWrap>
  );
}
