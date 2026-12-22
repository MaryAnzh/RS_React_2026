import { Loader, Typography } from '~components';

import * as Style from './styled';

export function ComponentLoader() {
  return (
    <Style.ComponentLoaderWrap>
      <Loader />
      <Typography as="p" view="heading-sm">
        Loading...
      </Typography>
    </Style.ComponentLoaderWrap>
  );
}
