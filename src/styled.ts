import styled from '@emotion/styled';

import { Typography } from '~components';
import { MEDIA_BREAKPOINTS } from '~constants';

export const AppWrap = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: var(--s-2);
  gap: var(--s-2);
  color: var(--accent00);

  @media (min-width: ${MEDIA_BREAKPOINTS.TABLET}px) {
    padding: var(--s-3);
    gap: var(--s-3);
  }
`;

export const AppHeading = styled(Typography)`
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--s-2);
`;

export const Results = styled.section`
  display: grid;
  justify-items: center;
  gap: var(--s-2);
`;
