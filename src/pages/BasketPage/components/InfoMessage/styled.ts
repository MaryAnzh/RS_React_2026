import styled from '@emotion/styled';
import { Typography } from '~components';
import type { InfoMessageVariant } from './types';

export const InfoMessageWrap = styled(Typography)<InfoMessageVariant>`
  width: 100%;
  padding: var(--size-1) var(--size-2);
  border-radius: var(--size-1);
  outline-offset: -1px;

  ${({ variant }) =>
    variant === 'error'
      ? `
          outline: 1px solid var(--error-00);
          color: var(--error-00);
        `
      : `
          outline: 1px solid var(--info-00);
          color: var(--info-00);
        `}
`;
