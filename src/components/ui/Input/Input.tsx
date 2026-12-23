import type { ChangeEvent } from 'react';

import type { InputProps } from './types';
import * as S from './styled';

export function Input({ value, onChange, label, error, id, ...rest }: InputProps) {
  const errorId = `${id}-error`;

  return (
    <S.InputWrap>
      {label && <S.InputLabel htmlFor={id}>{label}</S.InputLabel>}
      <S.InputFieldWrap hasError={Boolean(error)}>
        <S.InputField
          {...rest}
          id={id}
          value={value}
          aria-invalid={Boolean(error)}
          autoComplete="off"
          aria-describedby={error ? errorId : undefined}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
        />
      </S.InputFieldWrap>
      {error && <S.InputError id={errorId}>{error}</S.InputError>}
    </S.InputWrap>
  );
}
