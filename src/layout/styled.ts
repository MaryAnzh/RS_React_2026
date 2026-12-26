import styled from '@emotion/styled';

export const LayoutWrap = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 100%;
  grid-template-rows: auto 1fr auto;
  justify-content: center;
  overflow: hidden;
`;

export const Main = styled.main`
  width: 100%;
  height: 100%;
  overflow: hidden;
  padding: var(--size-4);
`;
