import { Button } from '../Button';
import { Typography } from '../Typography';
import * as Style from './styled';
import type { QuantityControlProps } from './types';

export function QuantityControl({
  quantity,
  disabled,
  disableDecrease,
  onAdd,
  onRemove,
  ...rest
}: QuantityControlProps) {
  return (
    <Style.QuantityWrap {...rest}>
      <Button
        text="-"
        colorVariant="PRIMARY"
        aria-label="Decrease quantity"
        onClick={onRemove}
        disabled={disableDecrease}
      />
      <Typography as="span" view="body-md">
        {quantity}
      </Typography>
      <Button
        text="+"
        colorVariant="PRIMARY"
        aria-label="Increase quantity"
        onClick={onAdd}
        disabled={disabled}
      />
    </Style.QuantityWrap>
  );
}
