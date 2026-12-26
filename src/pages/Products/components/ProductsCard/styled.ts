import styled from '@emotion/styled';
import { Image } from '~components';

export const ProductsCardWrap = styled.article`
  width: 100%;
  display: grid;
  grid-template-rows: 360px 64px max-content max-content auto;
  grid-template-columns: repeat(2, 1fr);
  align-items: center;
  padding: var(--size-2);
  gap: var(--size-2);
  background-color: var(--base-02);
  border-radius: var(--size-1);
  align-items: start;

  div {
    grid-column: 1;
  }
  button {
    grid-column: 2;
  }
  h3,
  p,
  span {
    grid-column: 1 / -1;
  }
  span {
    text-align: right;
  }
`;

export const CardImage = styled(Image)`
  grid-column: 1 / -1;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: var(--size-1);
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;
