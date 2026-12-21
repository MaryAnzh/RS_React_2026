import { Link } from '@tanstack/react-router';

import { Icon, Typography } from '~components';
import { PAGE_NOT_FOUND } from '~constants';

import * as Style from './styled';

export function NotFoundPage() {
  return (
    <Style.NotFoundWrap>
      <Typography as="p" view="body-md">
        404
      </Typography>
      <Typography as="h2" view="heading-md">
        {PAGE_NOT_FOUND}
      </Typography>

      <Style.LinkToCatalog>
        <Link to="/">
          <Icon iconName="arrow" />
          <Typography as="span" view="body-md">
            Go to Catalog
          </Typography>
        </Link>
      </Style.LinkToCatalog>
    </Style.NotFoundWrap>
  );
}
