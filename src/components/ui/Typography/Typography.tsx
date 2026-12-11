import type { TypographyComponentProps } from './types';
import * as S from './styled';

export function Typography({ children, onClick, ...rest }: TypographyComponentProps) {
  return (
    <S.TypographyWrap onClick={onClick} {...rest}>
      {children}
    </S.TypographyWrap>
  );
}
