import styled from '@emotion/styled';
import { Icon } from '~components';
import { MEDIA_MAX_WIDTH } from '../../../constants/media';

export const HeaderWrap = styled.header`
  width: 100%;
  display: grid;
  grid-template-columns: auto auto 1fr;
  align-items: center;
  background-color: var(--base03);
  color: var(--base00);
  padding: var(--s-3) var(--s-4);
  gap: var(--s-4);
  color: var(--base01);

  nav {
    justify-self: end;
  }

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    gap: var(--s-2);

    h1 {
      font-size: 18px;
    }
  }
`;

export const Logo = styled(Icon)`
  color: var(--base01);
`;
