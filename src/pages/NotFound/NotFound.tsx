import { Button, Typography } from '~components';
import * as Style from './styled';
import { NOT_FOUND } from '~constants';
import { Link } from '@tanstack/react-router';

export function NotFoundPage() {
  return (
    <Style.NotFoundWrap>
      <Typography as="h2" view="heading-md">
        {NOT_FOUND}
      </Typography>
      <Typography as="p" view="body-md">
        404
      </Typography>
      <Link to="/">
        <Button
          text="Go back"
          iconName="arrow"
          colorVariant="ACCENT"
          type="button"
          aria-label="Go back"
        />
      </Link>
    </Style.NotFoundWrap>
  );
}
