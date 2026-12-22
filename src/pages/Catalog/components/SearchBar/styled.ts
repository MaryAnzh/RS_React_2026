import styled from '@emotion/styled';

export const SearchBarWrap = styled.form`
  width: 100%;
  display: grid;
  grid-template-columns: 1fr min-content;
  align-items: center;
  gap: var(--s-2);

  button {
    height: var(--s-5);
    width: var(--s-5);
    color: var(--base00);
    padding: 0;

    svg {
      width: var(--s-5);
    }
  }
`;
