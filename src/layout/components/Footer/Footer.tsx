import { Typography } from '~components';

import * as Style from './styled';

export function Footer() {
  return (
    <Style.FooterWrap>
      <Typography as="span" view="body-md">
        2026, MaryAnzh
      </Typography>
    </Style.FooterWrap>
  );
}
