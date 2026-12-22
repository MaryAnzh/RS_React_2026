import styled from '@emotion/styled';
import { Input, Typography } from '~components';
import { MEDIA_MAX_WIDTH } from '~constants';
import { Pagination } from './components';

export const CatalogWrap = styled.section`
  color: inherit;
  text-decoration: none;
  width: 100%;
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: min-content auto 360px;
  grid-template-rows: 36px auto;
  gap: var(--s-2);
  overflow: hidden;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(3, min-content) auto 120px;
  }
`;

export const PageTitle = styled(Typography)`
  grid-row: 1;
  grid-column: 1;
`;

export const SearchBar = styled(Input)`
  grid-row: 1;
  grid-column: 2;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-column: 1;
    grid-row: 2;
  }
`;

export const PaginationComponent = styled(Pagination)`
  grid-column: 3 / 4;
  grid-row: 1;
  padding-right: 2px;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-column: 1;
    grid-row: 3;
  }
`;

export const CardsWrap = styled.div`
  grid-row: 2;
  grid-column: 1 / 3;
  width: 100%;
  height: 100%;
  overflow: auto;
  display: grid;
  gap: var(--s-2);
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  grid-auto-rows: max-content;
  justify-items: start;
  overflow-x: hidden;
  overflow-y: auto;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-column: 1;
    grid-row: 4;
    grid-template-columns: repeat(auto-fill, minmax(124px, 1fr));
    gap: var(--s-0);
  }
`;

export const CharacterDetails = styled.div`
  grid-row: 2;
  grid-column: 3 / 4;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: var(--s-1-2);
  outline: 1px dotted var(--base01);
  margin: 2px;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-column: 1;
    grid-row: 5;
    outline: none;
  }
`;

export const LoaderWrap = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
