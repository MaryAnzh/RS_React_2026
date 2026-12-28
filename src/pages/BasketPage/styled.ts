import styled from '@emotion/styled';
import { MEDIA_MAX_WIDTH } from '~components';

export const BasketPageWrap = styled.section`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--size-2);
  padding: var(--size-2);
  overflow: hidden;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    padding: var(--size-1);
    gap: var(--size-1);

    h2 {
      font-size: var(--size-3);
    }
    h3 {
      font-size: var(--size-2);
      font-weight: 300;
    }
  }
`;

export const BasketItems = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--size-2);
  overflow: auto;
`;
