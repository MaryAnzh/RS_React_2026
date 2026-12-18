import { css } from '@emotion/react';
import styled from '@emotion/styled';

import { DOTS_COUNT } from './constants';

export const LoaderWrap = styled.div`
  position: relative;
  width: var(--s-10);
  height: var(--s-10);
  animation: loader-spin 1s linear infinite;

  @keyframes loader-spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

export const LoaderDot = styled.span`
  width: var(--s-3);
  height: var(--s-3);
  border-radius: 50%;
  background-color: var(--accent00);
`;

export const LoaderDotWrap = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  ${() => {
    const styles = Array.from({ length: DOTS_COUNT / 2 })
      .map(
        (_, index) => css`
          &:nth-of-type(${index + 1}) {
            transform: rotate(${index * 45}deg);
            span:nth-of-type(1) {
              transform: scale(${1 - (index + DOTS_COUNT / 2) * 0.1});
            }
            span:nth-of-type(2) {
              transform: scale(${1 - index * 0.1});
            }
          }
        `,
      )
      .join('');
    return css`
      ${styles}
    `;
  }}
`;
