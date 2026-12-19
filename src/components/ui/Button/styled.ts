import styled from '@emotion/styled';
import { css } from '@emotion/react';

import type { ButtonStyleProps } from './types';
import { BUTTON_COLOR, BUTTON_SIZES } from './constants';
import { ButtonDefault } from './styled-base';
import { buttonActions } from './styled-actions';
export const ButtonWrap = styled(ButtonDefault)<ButtonStyleProps>`
  ${({ colorVariant = 'PRIMARY', buttonWidth = 'fit-content', size = 'MD' }) => {
    const { height, borderRadius, paddingHorizontal, paddingVertical, gap } = BUTTON_SIZES[size];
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
      gap: ${gap};
      background: ${bg};
      color: ${color};
      white-space: nowrap;
      ${buttonActions(bgHover, colorHover, bgFocus, colorFocus, borderFocus, bgActive, colorActive)}
    `;
  }}
`;
