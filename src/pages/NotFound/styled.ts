import styled from '@emotion/styled';

export const NotFoundWrap = styled.section`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: var(--s-2);
  gap: var(--s-10);

  p {
    font-size: var(--s-10);
  }
`;
export const LinkToCatalog = styled.div`
  width: fit-content;
  height: fit-content;
  padding: var(--s-1-2) var(--s-2);
  border-radius: var(--s-1);
  background-color: var(--accent03);
  transition: 0.3s ease;

  a {
    text-decoration: none;
    color: var(--base00);
    display: flex;
    gap: var(--s-2);
    font-size: var(--s-2);

    svg {
      height: var(--s-2);
      width: auto;
    }
  }

  &:hover {
    background-color: var(--accent02);
  }
`;
