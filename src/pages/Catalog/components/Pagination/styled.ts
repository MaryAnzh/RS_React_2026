import styled from '@emotion/styled';
import { Button } from '~components';
import { MEDIA_MAX_WIDTH } from '~constants';

export const PaginationWrap = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--s-1);
`;

export const PaginationItem = styled(Button)`
  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    width: var(--s-3);
    height: var(--s-3);
    padding: 0;
    font-size: 12px;
  }
`;

export const Ellipsis = styled.span`
  width: var(--s-4);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--base01);
  user-select: none;
`;
