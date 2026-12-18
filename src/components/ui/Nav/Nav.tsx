import { ROUTES, ROUTES_ARRAY } from '~constants';

import { Typography } from '../Typography';
import * as Style from './styled';

export function Nav() {
  return (
    <Style.NavigationWrap>
      {ROUTES_ARRAY.map((key, index, arr) => (
        <>
          <Style.NavigationLink key={key} to={ROUTES[key].path}>
            <Typography as="span" view="body-md">
              {ROUTES[key].name}
            </Typography>
          </Style.NavigationLink>
          {index < arr.length - 1 && <Style.Dot />}
        </>
      ))}
    </Style.NavigationWrap>
  );
}
