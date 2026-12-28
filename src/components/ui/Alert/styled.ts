import styled from '@emotion/styled';
import type { AlertVariant } from './types';
import { css } from '@emotion/react';
import { Typography } from '../Typography';
import { Button } from '../Button';

export const AlertWrapper = styled.div<AlertVariant>`
  width: 100%;
  max-width: 360px;
  display: grid;
  grid-template-columns: auto max-content;
  gap: var(--size-2);
  padding: var(--size-2);
  background: var(--base-01);
  ${({ variant }) =>
    variant === 'error'
      ? css`
          color: var(--error-01);
          outline: var(--error-01);
        `
      : css`
          color: var(--info-00);
          outline: var(--info-00);
        `}
`;

export const AlertTitle = styled(Typography)`
  grid-column: 1 / 2;
`;

export const AlertDescription = styled(Typography)`
  grid-column: 1 / 3;
  grid-row: 2;
`;

export const AlertButton = styled(Button)`
  grid-column: 2 / 3;
  grid-row: 1;
`;
