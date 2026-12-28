import { Button, Typography } from '~components';
import { GO_TO_CATALOG, PAGE_NOT_FOUND } from '~constants';

import * as Style from './styled';

export function NotFoundPage() {
  return (
    <Style.NotFoundWrap>
      <Typography as="p" view="heading-lg">
        404
      </Typography>
      <Typography as="h2" view="heading-md">
        {PAGE_NOT_FOUND}
      </Typography>
      <Button aria-label={GO_TO_CATALOG} linkTo="/" text={GO_TO_CATALOG} colorVariant="PRIMARY" />
    </Style.NotFoundWrap>
  );
}
