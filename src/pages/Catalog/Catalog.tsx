import { Typography } from '~components';
import * as Style from './styled';
import { CATALOG } from '~constants';

export function CatalogPage() {
  return (
    <Style.CatalogWrap>
      <Typography as="h2" view="heading-md">
        {CATALOG}
      </Typography>
    </Style.CatalogWrap>
  );
}
