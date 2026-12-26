import { APP_TITLE } from '~constants';
import { Typography, Nav, ThemeToggle } from '~components';

import * as Style from './styled';

export function Header() {
  return (
    <Style.HeaderWrap>
      <Style.Logo iconName="logo" iconSize="LG" ariaLabel="logo" />
      <Typography as="h1" view="heading-md">
        {APP_TITLE}
      </Typography>
      <Nav />
      <ThemeToggle />
    </Style.HeaderWrap>
  );
}
