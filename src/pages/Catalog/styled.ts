import styled from '@emotion/styled';
import { Typography } from '~components';
import { MEDIA_MAX_WIDTH } from '~constants';

export const CatalogWrap = styled.section`
  width: 100%;
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: auto 360px;
  gap: var(--s-2);
  overflow: hidden;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-template-columns: 1fr;
    grid-template-rows: min-content min-content auto 120px;
  }
`;

export const PageTitle = styled(Typography)`
  grid-row: 1;
  grid-column: 1;
`;

export const CardsWrap = styled.div`
  grid-row: 2;
  grid-column: 1;
  width: 100%;
  height: 100%;
  overflow: auto;
  display: grid;
  gap: var(--s-2);
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  justify-items: start;
  overflow-x: hidden;
  overflow-y: auto;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-column: 1;
    grid-row: 3;
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: var(--s-0);
  }
`;

export const EmptyResult = styled.div`
  width: 100%;
  max-width: 320px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: var(--s-2);
`;

export const Pagination = styled.div`
  width: 100%;
  grid-column: 2;
  grid-row: 1;
  justify-self: self-end;
  text-align: right;
  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-column: 1;
    grid-row: 2;
  }
`;

export const CharacterDetails = styled.div`
  grid-row: 2;
  grid-column: 2;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: var(--s-2);
  border-radius: var(--s-1-2);
  outline: 1px dotted var(--base01);
  offset: -1px;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-column: 1;
    grid-row: 4;
  }
`;
