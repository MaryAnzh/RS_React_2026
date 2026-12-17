import { Typography } from '~components';
import * as Style from './styled';
import { ABOUT } from '~constants';

export function AboutPage() {
  return (
    <Style.AboutWrap>
      <Typography as="h2" view="heading-md">
        {ABOUT}
      </Typography>
    </Style.AboutWrap>
  );
}
