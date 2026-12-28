import * as Style from './styled';
import type { AlertProps } from './types';

export function Alert({ title, datatype, callback, buttonText, variant = 'info' }: AlertProps) {
  return (
    <Style.AlertWrapper variant={variant} role="alert">
      <Style.AlertTitle>{title}</Style.AlertTitle>
      <Style.AlertDescription>{datatype}</Style.AlertDescription>
      <Style.AlertButton type="button" colorVariant="ACCENT" text={buttonText} onClick={callback} />
    </Style.AlertWrapper>
  );
}
