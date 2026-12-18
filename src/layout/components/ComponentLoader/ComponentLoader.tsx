import { Loader } from '~components';

import * as Style from './styled';

export function ComponentLoader() {
  return (
    <Style.ComponentLoaderWrap>
      <Loader />
    </Style.ComponentLoaderWrap>
  );
}
