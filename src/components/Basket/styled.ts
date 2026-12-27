import styled from '@emotion/styled';
import { Typography } from '../ui';

export const BasketWrap = styled.div`
  display: flex;
  align-items: center;
  gap: var(--size-2);
`;

export const IconWrap = styled.div`
  position: relative;
  height: 40px;

  svg {
    height: 32px;
    width: 32px;
  }
`;

export const BasketCount = styled(Typography)`
  position: absolute;
  width: var(--size-4);
  height: var(--size-4);
  top: -16px;
  right: -16px;
  border-radius: 50%;
  background-color: var(--accent-04);
  color: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 200;
  padding: var(--size-05);
`;

export const BasketPrice = styled(Typography)`
  width: var(--size-10);
  min-width: var(--size-10);
`;
