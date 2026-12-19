import { useLoaderData, useNavigate, useSearch } from '@tanstack/react-router';

import { Typography } from '~components';
import { CATALOG, ROUTES, SUCCESS } from '~constants';

import { Card } from './components';
import * as Style from './styled';

export function CatalogPage() {
  const { page = 1 } = useSearch({ from: ROUTES.CATALOG.path });
  const navigate = useNavigate({ from: ROUTES.CATALOG.path });

  const handlePageChange = (p: number) => {
    navigate({ search: (prev) => ({ ...prev, page: p }) });
  };

  const result = useLoaderData({ from: ROUTES.CATALOG.path });
  const success = result.status === SUCCESS;

  return (
    <Style.CatalogWrap>
      <Style.PageTitle as="h2" view="heading-md">
        {CATALOG}
      </Style.PageTitle>
      {success && (
        <Style.PaginationComponent
          page={page}
          totalPages={result.data.info.pages}
          onPageChange={handlePageChange}
        />
      )}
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
