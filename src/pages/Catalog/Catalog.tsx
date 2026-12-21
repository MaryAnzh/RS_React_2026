import { Outlet, useLoaderData, useMatch, useNavigate, useSearch } from '@tanstack/react-router';

import { Loader, Typography } from '~components';
import { CATALOG, ERROR, ROUTES, SUCCESS } from '~constants';
import type { ApiErrorType, CharactersPageType } from '~types';

import { Card, SearchBar } from './components';
import * as Style from './styled';

function CatalogHeading() {
  return (
    <Style.PageTitle as="h2" view="heading-md">
      {CATALOG}
    </Style.PageTitle>
  );
}

function OutletWrap() {
  return (
    <Style.CharacterDetails>
      <Outlet />
    </Style.CharacterDetails>
  );
}

function LoaderWrap() {
  return (
    <Style.LoaderWrap>
      <Loader />
    </Style.LoaderWrap>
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
  const { page = 1, search = '' } = useSearch({ from: ROUTES.CATALOG.path });
  const navigate = useNavigate({ from: ROUTES.CATALOG.path });
  const isLoading = useMatch({
    from: ROUTES.CATALOG.path,
    select: (match) => Boolean(match.isFetching),
  });
  const handleSearch = (value: string) => {
    navigate({
      search: (prev) => ({
        ...prev,
        search: value.trim() || undefined,
        page: 1,
      }),
    });
  };
  const handlePageChange = (p: number) => {
    navigate({ search: (prev) => ({ ...prev, page: p }) });
  };
  const result = useLoaderData({ from: ROUTES.CATALOG.path });
  const success = !isLoading && result.status === SUCCESS;
  return (
    <Style.CatalogWrap>
      <CatalogHeading />
      <SearchBar key={search} initialValue={search} onSubmit={handleSearch} />
      <Style.PaginationComponent
        page={page}
        totalPages={result.status === SUCCESS ? result.data.info.pages : 0}
        onPageChange={handlePageChange}
        disabled={isLoading}
      />
      <Style.CardsWrap>
        {isLoading && <LoaderWrap />}
        {success && result.data.results.length > 0 && switcher.success(result.data)}
        {success && result.data.results.length === 0 && switcher.emptyResult()}
        {!isLoading && result.status === ERROR && switcher.error(result)}
      </Style.CardsWrap>
      <OutletWrap />
    </Style.CatalogWrap>
  );
}
