import type { InfoMessageProps } from './types';
import { InfoMessageWrap } from './styled';

export function InfoMessage({ text, variant = 'info', ...rest }: InfoMessageProps) {
  return (
    <InfoMessageWrap view="body-md" variant={variant} {...rest}>
      {text}
    </InfoMessageWrap>
  );
}
