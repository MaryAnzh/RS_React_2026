import * as Style from './styled';
import { Typography, Nav } from '~components';

export function Header() {
  return (
    <Style.HeaderWrap>
      <Style.Logo iconName="logo" iconSize="LG" />
      <Typography as="h1" view="heading-md">
        Catalog
      </Typography>
      <Nav />
    </Style.HeaderWrap>
  );
}
