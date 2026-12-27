import styled from '@emotion/styled';
import { Button, Image, MEDIA_MAX_WIDTH, QuantityControl, Typography } from '~components';

export const ProductsCardWrap = styled.article`
  position: relative;
  width: 100%;
  display: grid;
  grid-template-columns: 320px 1fr auto;
  grid-template-rows: auto 1fr auto auto;
  padding: var(--size-3);
  gap: var(--size-4);
  border-bottom: 1px solid var(--secondary-02);

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    display: flex;
    flex-direction: column;
  }
`;

export const CardImage = styled(Image)`
  grid-column: 1 / 2;
  grid-row: 1 / -1;
  width: 100%;
  height: 100%;
  z-index: 1;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

export const ProductTitle = styled(Typography)`
  grid-column: 2 / 3;
  grid-row: 1 / 2;
`;

export const StockTag = styled(Typography)`
  grid-column: 3 / 4;
  grid-row: 1 / 2;
  display: flex;
  align-items: center;
  gap: var(--size-1);
  background-color: var(--base-03);
  padding: var(--size-1) var(--size-2);
  border-radius: var(--size-3);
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

export const ProductDescription = styled(Typography)`
  grid-column: 2 / 4;
  grid-row: 2;
`;

export const ProductPrice = styled(Typography)`
  grid-column: 2 / 4;
  grid-row: 3;
`;

export const Controls = styled(QuantityControl)`
  grid-column: 2 / 3;
  grid-row: 5;
`;

export const DeleteButton = styled(Button)`
  grid-column: 3 / 4;
  grid-row: 5;
`;
