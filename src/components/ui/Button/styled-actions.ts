import { css } from '@emotion/react';

export const buttonActions = (
  bgHover: string,
  colorHover: string,
  bgFocus: string,
  colorFocus: string,
  borderFocus: string,
  bgActive: string,
  colorActive: string,
) => {
  return css`
    & > span::first-letter {
      text-transform: uppercase;
    }
    &:hover {
      background: ${bgHover};
      color: ${colorHover};
    }

    &:focus {
      background: ${bgFocus};
      color: ${colorFocus};
      outline: 2px solid ${borderFocus};
      outline-offset: -2px;
    }

    &:active {
      background: ${bgActive};
      color: ${colorActive};
      outline: none;
      border: none;
    }

    &:disabled {
      opacity: 0.4;
      pointer-events: none;
    }
  `;
};
