import styled from '@emotion/styled';
import { Typography } from '../Typography';

export const NavigationWrap = styled.nav`
  width: fit-content;
  height: 100%;
  display: flex;
  align-items: center;
  gap: var(--s-1);
`;

export const NavigationItem = styled(Typography)`
  text-decoration: none;
  color: inherit;
`;
