import { css } from '@emotion/react';
import styled from '@emotion/styled';

import type { IconProps } from './types';

export const Icon = styled.span<Omit<IconProps, 'iconName' | 'iconSize'>>`
  max-width: 100%;
  max-height: 100%;
  flex-shrink: 0;

  ${({ rotate, size, width }) => {
    return css`
      ${
        rotate &&
        css`
          svg {
            transform: rotate(${rotate}deg);
          }
        `
      };

      ${
        (width || size) &&
        css`
          width: ${width ?? size}px;
          height: ${width ? 'auto' : `${size}px`};
        `
      }
    `;
  }}
`;

export const Svg = styled.svg`
  width: 100%;
  height: 100%;
`;
