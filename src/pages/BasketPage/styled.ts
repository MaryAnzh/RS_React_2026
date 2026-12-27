import styled from '@emotion/styled';

export const BasketPageWrap = styled.section`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--size-2);
  padding: var(--size-2);
  overflow: hidden;
`;

export const BasketItems = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--size-2);
  overflow: auto;
`;
