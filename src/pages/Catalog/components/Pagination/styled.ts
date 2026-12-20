import styled from '@emotion/styled';

export const PaginationWrap = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--s-1);
`;

export const PaginationItem = styled.button`
  height: var(--s-4);
  width: var(--s-4);
  border: none;
  background: var(--base02);
  padding: var(--s-1) var(--s-2);
  border-radius: 50%;
  cursor: pointer;
  transition: 0.3s ease-in-out;
  outline: 1px solid var(--base01);
  offset: -1px;
  display: flex;
  padding: 2px;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  color: var(--base01);

  &:hover {
    background: var(--base03);
    outline-color: var(--base00);
    color: var(--base00);
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const Ellipsis = styled.span`
  width: var(--s-4);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--base01);
  user-select: none;
`;
