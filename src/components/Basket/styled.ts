import styled from '@emotion/styled';
import { Typography } from '../ui';

export const BasketWrap = styled.div`
  a {
    display: flex;
    align-items: center;
    gap: var(--size-2);
    cursor: pointer;

    svg {
      height: 32px;
      width: 32px;
      color: var(--accent-04);
      transition: color 0.3s ease;
    }

    &:hover {
      svg {
        color: var(--secondary-01);
      }
    }

    &.active {
      pointer-events: none;
      svg,
      & > span {
        color: var(--secondary-01);
      }
    }
  }
`;

export const IconWrap = styled.div`
  position: relative;
  height: 40px;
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
  padding: 2px;
  transition: opacity 0.3s ease;
`;

export const BasketPrice = styled(Typography)`
  width: var(--size-8);
  min-width: var(--size-8);
  color: var(--accent-04);
`;
