import styled from '@emotion/styled';
import { MEDIA_MAX_WIDTH, Icon } from '~components';

export const HeaderWrap = styled.header`
  width: 100%;
  display: grid;
  grid-template-columns: auto auto 1fr auto;
  align-items: center;
  background-color: var(--base-02);
  color: var(--secondary-02);
  padding: var(--size-3) var(--size-4);
  gap: var(--size-4);

  nav {
    justify-self: end;
  }

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    gap: var(--size-2);

    h1 {
      font-size: 18px;
    }
  }
`;

export const Logo = styled(Icon)`
  color: var(--secondary-03);
`;
