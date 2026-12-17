import * as Style from './styled';
import { Typography, Nav } from '~components';

export function Header() {
  return (
    <Style.HeaderWrap>
      <Style.Logo iconName="logo" />
      <Typography as="h1" view="heading-lg">
        Catalog
      </Typography>
      <Nav />
    </Style.HeaderWrap>
  );
}
