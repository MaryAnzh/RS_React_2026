import styled from '@emotion/styled';

import { MEDIA_BREAKPOINTS } from '~constants';

export const AppWrap = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: var(--s-2);
  gap: var(--s-2);
  color: var(--accent00);
  overflow: hidden;

  @media (min-width: ${MEDIA_BREAKPOINTS.TABLET}px) {
    padding: var(--s-3);
    gap: var(--s-3);
  }
`;
