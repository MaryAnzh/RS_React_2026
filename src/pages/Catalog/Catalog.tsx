import { useLoaderData, useNavigate, useSearch, useRouterState } from '@tanstack/react-router';

import { Loader, Typography } from '~components';
import { CATALOG, ERROR, ROUTES, SUCCESS } from '~constants';

import { Card } from './components';
import * as Style from './styled';
import type { ApiErrorType, CharactersPageType } from '~types';

export function CatalogHeading() {
  return (
    <Style.PageTitle as="h2" view="heading-md">
      {CATALOG}
    </Style.PageTitle>
  );
}

const switcher = {
  success: (res: CharactersPageType) => res.results.map((item) => <Card key={item.id} {...item} />),
  emptyResult: () => (
    <Typography as="p" view="body-md">
      No characters found
    </Typography>
  ),
  error: (result: ApiErrorType) => (
    <Typography as="p" view="body-md">
      {result.error}
    </Typography>
  ),
};

export function CatalogPage() {
  const { page = 1 } = useSearch({ from: ROUTES.CATALOG.path });
  const navigate = useNavigate({ from: ROUTES.CATALOG.path });
  const isLoading = useRouterState({ select: (state) => state.isLoading });

  const handlePageChange = (p: number) => {
    navigate({ search: (prev) => ({ ...prev, page: p }) });
  };

  const result = useLoaderData({ from: ROUTES.CATALOG.path });
  const success = result.status === SUCCESS;
  const error = result.status === ERROR;
  return (
    <Style.CatalogWrap>
      <CatalogHeading />
      <Style.PaginationComponent
        page={page}
        totalPages={success ? result.data.info.pages : 0}
        onPageChange={handlePageChange}
        disabled={isLoading}
      />
      <Style.CardsWrap>
        {isLoading && <Loader />}
        {!isLoading && success && result.data.results.length > 0 && switcher.success(result.data)}
        {!isLoading && success && result.data.results.length === 0 && switcher.emptyResult()}
        {!isLoading && error && switcher.error(result)}
      </Style.CardsWrap>
      <Style.CharacterDetails>
        <Typography as="p" view="body-md">
          No Character Details
        </Typography>
      </Style.CharacterDetails>
    </Style.CatalogWrap>
  );
}
