import styled from '@emotion/styled';

export const CatalogWrap = styled.header`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const CardsWrap = styled.div`
  width: 100%;
  display: grid;
  gap: var(--s-2);
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  justify-items: start;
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
  display: flex;
  justify-content: center;
  align-items: center;
`;
