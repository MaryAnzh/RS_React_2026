import { css } from '@emotion/react';
import styled from '@emotion/styled';

import type { IconProps } from './types';
import { ICONS_SIZE } from './constants';

export const Icon = styled.svg<Omit<IconProps, 'iconName'>>`
  max-width: 100%;
  max-height: 100%;
  flex-shrink: 0;

  ${({ rotate, size, width, iconSize = 'MD' }) => {
    const s = ICONS_SIZE[iconSize];
    return css`
      ${
        rotate &&
        css`
          transform: rotate(${rotate}deg);
        `
      };

      ${
        s &&
        css`
          width: ${s};
          height: ${s};
        `
      }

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
