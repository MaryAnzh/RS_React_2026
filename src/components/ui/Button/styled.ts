import styled from '@emotion/styled';
import { css } from '@emotion/react';

import type { ButtonStyleProps } from './types';
import { BUTTON_COLOR, BUTTON_SIZES } from './constants';
import { ButtonDefault } from './styled-base';
import { buttonActions } from './styled-actions';
import { PRIMARY } from '~constants';
export const ButtonWrap = styled(ButtonDefault)<ButtonStyleProps>`
  position: relative ${({
    colorVariant = PRIMARY,
    buttonWidth = 'fit-content',
    size = 'MD',
    rotate = 0,
  }) => {
    const { height, borderRadius, paddingHorizontal, paddingVertical } = BUTTON_SIZES[size];
    const {
      bg,
      color,
      bgHover,
      colorHover,
      bgFocus,
      colorFocus,
      borderFocus,
      bgActive,
      colorActive,
    } = BUTTON_COLOR[colorVariant];
    const isGhostButton = colorVariant === 'GHOST';
    return css`
      width: ${buttonWidth};
      height: ${height};
      border-radius: ${borderRadius};
      text-transform: uppercase;
      padding: ${
        isGhostButton ? `${paddingVertical} 0` : `${paddingVertical} ${paddingHorizontal}`
      };
      gap: var(--size-2);
      background: ${bg};
      color: ${color};
      white-space: nowrap;
      ${buttonActions(bgHover, colorHover, bgFocus, colorFocus, borderFocus, bgActive, colorActive)}
      transform-origin: center;
      transform: rotate(${rotate}deg);
    `;
  }} svg {
    height: var(--size-1-2);
  }

  ${({ IconButton = false }) =>
    IconButton &&
    css`
      width: var(--size-4);
      height: var(--size-4);
      border-radius: 50%;
      padding: 0;
      margin: 0;
      border: none;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 1rem;
      outline: 1px solid var(--base-01);
      overflow: hidden;

      svg {
        height: 12px;
        width: auto;
      }

      &:hover,
      &:focus {
        border: none;
        outline: 1px solid var(--base-01);
      }
    `}
  ${({ blocked = false }) =>
    blocked &&
    css`
      cursor: not-allowed;
      pointer-events: none;
    `}
  transition: 0.3s ease;
  span {
    color: inherit;
  }
  a {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
    background: transparent;
  }
`;
