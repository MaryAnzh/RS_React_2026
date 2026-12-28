import { APP_TITLE } from '~constants';

import * as Style from './styled';

export function Header() {
  return (
    <Style.HeaderWrap>
      <Style.Logo iconName="logo" iconSize="LG" ariaLabel="logo" />
      <Style.HeaderTitle as="h1" view="heading-sm">
        {APP_TITLE}
      </Style.HeaderTitle>
      <Style.HeaderBasket />
      <Style.Navigation />
      <Style.HeaderThemeToggle />
    </Style.HeaderWrap>
  );
}
