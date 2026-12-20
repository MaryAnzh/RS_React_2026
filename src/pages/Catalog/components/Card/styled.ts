import styled from '@emotion/styled';
import { Image } from '~components';

export const CardWrap = styled.article`
  width: 100%;
  a {
    border: none;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    background: var(--base02);
    gap: var(--s-1);
    padding: var(--s-2);
    border-radius: var(--s-1);
    outline: 1px solid var(--secondary02);
    outline-offset: -1px;
    text-align: left;
    cursor: pointer;
    transition:
      outline 0.3s ease-in-out,
      transform 0.3s ease-in-out;

    &:hover {
      outline: 1px solid var(--base00);
    }

    &:active {
      outline: 1px solid var(--base03);
      transform: scale(0.98);
    }
  }
`;

export const CardImage = styled(Image)`
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: var(--s-1);
  object-fit: cover;
`;
