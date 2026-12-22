import styled from '@emotion/styled';
import { Image } from '~components';

export const CardWrap = styled.article`
  background: var(--base02);
  width: 100%;
  padding: var(--s-2);
  border-radius: var(--s-1);
  outline: 1px solid var(--secondary02);
  outline-offset: -1px;

  &:hover {
    outline: 1px solid var(--base00);
  }

  &:active {
    outline: 1px solid var(--base03);
    transform: scale(0.98);
  }

  a {
    border: none;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--s-1);

    text-align: left;
    cursor: pointer;
    transition:
      outline 0.3s ease-in-out,
      transform 0.3s ease-in-out;
    overflow: hidden;

    h3 {
      height: 52px;
    }

    h3,
    span:nth-of-type(2) {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    &:hover,
    &:focus,
    &:active {
      outline: none;

      h3,
      span {
        outline: none;
      }
    }
  }
`;

export const CardImage = styled(Image)`
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: var(--s-1);
  overflow: hidden;
`;
