import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { DOTS_COUNT } from './constants';

const dotsSet = Array.from({ length: DOTS_COUNT / 2 }).reduce<string>(
  (acc, _, n) =>
    acc +
    `
      &:nth-of-type(${n + 1}) {
        transform: rotate(${n * -45}deg);

        span:nth-of-type(1) {
            transform: scale(${1 - n * 0.1});
            opacity: ${1 - n * 0.1};
        }
        span:nth-of-type(2) {
            transform: scale(${0.6 - n * 0.1});
            opacity: ${0.6 - n * 0.1};
        }
        &:nth-of-type(4) {
                span:nth-of-type(2) {opacity: 0;}

        }
      }
    `,
  ``,
);

export const LoaderWrap = styled.div`
  position: relative;
  width: 120px;
  height: 120px;
  animation: loader-spin 1.2s linear infinite;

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
  width: var(--size-3);
  height: var(--size-3);
  border-radius: 50%;
  background-color: var(--accent-00);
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
  ${css`
    ${dotsSet}
  `}
`;
