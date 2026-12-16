import styled from '@emotion/styled';
import { Typography } from '~components';

export const List = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, 360px);
  gap: var(--s-2);
  margin: 0;
  padding: 0;
  list-style: none;
  justify-content: space-around;
`;

export const Item = styled.li`
  display: grid;
  gap: var(--s-1);
`;

export const Actions = styled.div`
  display: flex;
  justify-content: center;
  gap: var(--s-1);
`;

export const Status = styled(Typography)`
  margin: 0;
  text-align: center;
`;
