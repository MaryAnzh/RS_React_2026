import styled from '@emotion/styled';
import type { TypographyComponentProps } from './types';
import { css } from '@emotion/react';
import { TYPOGRAPHY_STYLES } from './constants';
import { MEDIA_MAX_WIDTH } from '../../constants';

export const TypographyWrap = styled.p<TypographyComponentProps>`
  ${({ view, fontFamily, withoutUppercase, isRegular, maxLines }) => {
    const textView = view || 'body-md';
    const isMainFont = textView.includes('heading');
    const textFontFamily = isMainFont ? 'main' : fontFamily || 'secondary';
    const { size, lineHeight, weight, media } = TYPOGRAPHY_STYLES[textView];

    return css`
      font-family: var(--font-${textFontFamily});
      font-size: ${size};
      line-height: ${lineHeight};
      font-weight: ${isRegular ? 300 : weight};
      color: var(--text-primary);

      ${
        media &&
        css`
        @media ${MEDIA_MAX_WIDTH.MOBILE} {
          font-size: ${media.size};
          line-height: ${media.lineHeight};
        }
      `
      }

      ${
        !withoutUppercase &&
        css`
          display: block;
          &::first-letter {
            text-transform: uppercase;
          }
        `
      }

      ${
        maxLines &&
        css`
          display: -webkit-box;
          -webkit-line-clamp: ${maxLines};
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
        `
      }
    `;
  }}
`;
