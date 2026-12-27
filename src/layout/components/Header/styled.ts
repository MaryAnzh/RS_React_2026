import styled from '@emotion/styled';
import { MEDIA_MAX_WIDTH, Icon, Typography, Nav, Basket, ThemeToggle } from '~components';

export const HeaderWrap = styled.header`
  width: 100%;
  display: grid;
  grid-template-columns: min-content 1fr repeat(3, auto);
  align-items: center;
  background-color: var(--base-02);
  color: var(--secondary-02);
  padding: var(--size-3) var(--size-4);
  gap: var(--size-4);

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    gap: var(--size-2);
    grid-template-columns: 32px 1fr auto auto;
  }
`;

export const Logo = styled(Icon)`
  color: var(--secondary-03);
  grid-column: 1;
  grid-row: 1;
`;

export const HeaderTitle = styled(Typography)`
  grid-column: 2 / 3;
  grid-row: 1;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-column: 2 / 5;
  }
`;

export const HeaderBasket = styled(Basket)`
  grid-column: 3 / 4;
  grid-row: 1;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-column: 3 / 4;
    grid-row: 2;
  }
`;

export const Navigation = styled(Nav)`
  grid-column: 4 / 5;
  grid-row: 1;
  justify-self: end;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-column: 1 / 3;
    grid-row: 2;
    justify-self: start;
  }
`;

export const HeaderThemeToggle = styled(ThemeToggle)`
  grid-column: 5 / 6;
  grid-row: 1;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    grid-column: 4 / 5;
    grid-row: 2;
  }
`;
