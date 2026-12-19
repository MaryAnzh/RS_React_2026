import styled from '@emotion/styled';

export const LayoutWrap = styled.div`
  width: 100%;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 100%;
  grid-template-rows: auto 1fr auto;
  justify-content: center;
`;

export const Main = styled.main`
  width: 100%;
  height: 100%;
  padding: var(--s-4);
`;
