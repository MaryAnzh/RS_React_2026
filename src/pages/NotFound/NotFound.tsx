import { Typography } from '~components';
import * as Style from './styled';

export function NotFoundPage() {
  return (
    <Style.NotFoundWrap>
      <Typography as="h2" view="heading-md">
        Not Found page
      </Typography>
    </Style.NotFoundWrap>
  );
}
