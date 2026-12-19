import { APP_TITLE } from '~constants';
import * as Style from './styled';
import { Typography, Nav } from '~components';

export function Header() {
  return (
    <Style.HeaderWrap>
      <Style.Logo iconName="logo" iconSize="LG" ariaLabel="logo" />
      <Typography as="h1" view="heading-md">
        {APP_TITLE}
      </Typography>
      <Nav />
    </Style.HeaderWrap>
  );
}
