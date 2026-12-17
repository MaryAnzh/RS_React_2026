import { ROUTES, ROUTES_ARRAY } from '../../../constants/router';

import * as Style from './styled';

export function Nav() {
  return (
    <Style.NavigationWrap>
      {ROUTES_ARRAY.map((key) => (
        <Style.NavigationItem key={key} as="a" view="body-md">
          {ROUTES[key].name}
        </Style.NavigationItem>
      ))}
    </Style.NavigationWrap>
  );
}
