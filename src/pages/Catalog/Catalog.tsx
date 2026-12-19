import { useLoaderData } from '@tanstack/react-router';

import { Typography } from '~components';
import * as Style from './styled';
import { CATALOG, ROUTES } from '~constants';
import { Card } from './components';

export function CatalogPage() {
  const result = useLoaderData({ from: ROUTES.CATALOG.path });

  return (
    <Style.CatalogWrap>
      <Style.PageTitle as="h2" view="heading-md">
        {CATALOG}
      </Style.PageTitle>
      <Style.Pagination>Pagination</Style.Pagination>
      <Style.CardsWrap>
        {result.status === 'success' &&
          result.data.results.map((item) => <Card key={item.id} {...item} />)}
      </Style.CardsWrap>
      <Style.CharacterDetails>
        <Typography as="p" view="body-md">
          No Character Details
        </Typography>
      </Style.CharacterDetails>
    </Style.CatalogWrap>
  );
}
