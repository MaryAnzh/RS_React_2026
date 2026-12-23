import { DOTS_COUNT } from './constants';
import * as Style from './styled';

export function Loader() {
  return (
    <Style.LoaderWrap>
      {Array.from({ length: DOTS_COUNT / 2 }).map((_, index) => (
        <Style.LoaderDotWrap key={index}>
          <Style.LoaderDot key={`dot-${index}-1`} />
          <Style.LoaderDot key={`dot-${index}-2`} />
        </Style.LoaderDotWrap>
      ))}
    </Style.LoaderWrap>
  );
}
