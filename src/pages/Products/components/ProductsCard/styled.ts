import styled from '@emotion/styled';
import { Image, MEDIA_MAX_WIDTH, Typography } from '~components';

export const ProductsCardWrap = styled.article`
  position: relative;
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

export const StockTag = styled(Typography)`
  z-index: 2;
  position: absolute;
  top: var(--size-2);
  right: var(--size-2);
  display: flex;
  align-items: center;
  gap: var(--size-1);
  background-color: var(--base-03);
  padding: var(--size-1);
  border-radius: var(--size-2);
  color: var(--secondary-02);
  outline: 1px solid var(--secondary-02);
  outline-offset: -1px;
  font-weight: 600;
  box-shadow: 4px 4px 4px var (--secondary-02);

  span {
    font-weight: 700;
    font-size: var(--size-2);
  }
`;

export const CardImage = styled(Image)`
  grid-column: 1 / 3;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: var(--size-1);
  overflow: hidden;
  z-index: 1;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;
