import { Typography } from '~components';
import * as Style from './styled';

export function AboutPage() {
  return (
    <Style.AboutWrap>
      <Typography as="h2" view="heading-md">
        About page
      </Typography>
    </Style.AboutWrap>
  );
}
