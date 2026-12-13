import styled from '@emotion/styled';

export const List = styled.ul`
  display: grid;
  gap: var(--s-2);
  margin: 0;
  padding: 0;
  list-style: none;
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

export const Status = styled.p`
  margin: 0;
  color: var(--base04);
  text-align: center;
`;
