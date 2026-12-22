import styled from '@emotion/styled';
import { Link } from '@tanstack/react-router';

export const NavigationWrap = styled.nav`
  width: fit-content;
  height: 100%;
  display: flex;
  align-items: center;
  gap: var(--s-1);
`;

export const NavigationLink = styled(Link)`
  span {
    color: var(--secondary03);
    font-weight: 300;
    transition: color 0.3s ease;

    &:hover {
      color: var(--base00);
    }
  }

  &.active {
    span {
      color: var(--base00);
      font-weight: 500;
      pointer-events: none;
    }
  }
`;

export const Dot = styled.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background-color: var(--secondary03);
`;
