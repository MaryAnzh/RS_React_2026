import styled from '@emotion/styled';

export const ProductsPageWrap = styled.section`
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-rows: auto 1fr;
  gap: var(--size-2);
  overflow: hidden;
`;

export const LoaderWrap = styled.div`
  width: 100%;
  height: 100%;
  grid-row: 1 / 2;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ProductsWrap = styled.section`
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, 320px);
  gap: var(--size-2);
  overflow: auto;
`;
