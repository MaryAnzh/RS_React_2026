import styled from '@emotion/styled';
import { Image, MEDIA_MAX_WIDTH } from '~components';

export const ProductsCardWrap = styled.article`
  width: 100%;
  display: grid;
  grid-template-rows: 360px 64px max-content max-content auto;
  grid-template-columns: auto 1fr;
  align-items: center;
  padding: var(--size-2);
  gap: var(--size-2);
  background-color: var(--base-02);
  border-radius: var(--size-1);
  align-items: start;

  div:nth-of-type(2) {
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

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-template-rows: 240px 64px max-content max-content auto;
  }
`;

export const CardImage = styled(Image)`
  grid-column: 1 / 3;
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
