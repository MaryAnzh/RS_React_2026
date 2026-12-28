import styled from '@emotion/styled';
import { Link } from '@tanstack/react-router';

export const NavigationWrap = styled.nav`
  width: fit-content;
  height: 100%;
  display: flex;
  align-items: center;
  gap: var(--size-1);
`;

export const NavigationLink = styled(Link)`
  span {
    color: var(--secondary-03);
    font-weight: 300;
    transition: color 0.3s ease;

    &:hover {
      color: var(--secondary-00);
    }
  }

  &.active {
    span {
      color: var(--secondary-00);
      font-weight: 500;
      pointer-events: none;
    }
  }
`;

export const Dot = styled.span`
  width: var(--size-00);
  height: var(--size-00);
  border-radius: 50%;
  background-color: var(--secondary-03);
`;
