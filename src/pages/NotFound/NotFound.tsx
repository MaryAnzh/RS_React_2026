import { Typography } from '~components';
import * as Style from './styled';
import { NOT_FOUND } from '~constants';

export function NotFoundPage() {
  return (
    <Style.NotFoundWrap>
      <Typography as="h2" view="heading-md">
        {NOT_FOUND}
      </Typography>
    </Style.NotFoundWrap>
  );
}
