import { useLoaderData } from '@tanstack/react-router';

import { Typography } from '~components';
import * as Style from './styled';
import { CATALOG, ROUTES } from '~constants';

export function CatalogPage() {
  const result = useLoaderData({ from: ROUTES.CATALOG.path });

  return (
    <Style.CatalogWrap>
      <Typography as="h2" view="heading-md">
        {CATALOG}
      </Typography>
      <Typography view="body-md">
        {result.status === 'success' ? `Loaded: ${result.data.results.length}` : result.error}
      </Typography>
    </Style.CatalogWrap>
  );
}
