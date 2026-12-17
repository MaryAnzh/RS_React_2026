import styled from '@emotion/styled';
import { Icon } from '~components';

export const HeaderWrap = styled.header`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: var(--base03);
`;

export const Logo = styled(Icon)`
  width: var(--s-8);
  height: var(--s-8);
`;
