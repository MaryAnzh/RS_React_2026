import { ROUTES, ROUTES_ARRAY } from '~constants';

import { Fragment } from 'react';

import { Typography } from '../Typography';
import * as Style from './styled';

export function Nav() {
  return (
    <Style.NavigationWrap>
      {[ROUTES_ARRAY[0], ROUTES_ARRAY[1]].map((key, index, arr) => (
        <Fragment key={key}>
          <Style.NavigationLink to={ROUTES[key].path}>
            <Typography as="span" view="body-md">
              {ROUTES[key].name}
            </Typography>
          </Style.NavigationLink>
          {index < arr.length - 1 && <Style.Dot />}
        </Fragment>
      ))}
    </Style.NavigationWrap>
  );
}
