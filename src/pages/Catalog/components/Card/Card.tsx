import { Typography } from '~components';
import { ROUTES } from '~constants';

import type { CardProps } from './types';
import * as Style from './styled';
import { Link } from '@tanstack/react-router';

export function Card({ id, image, name, gender, location }: CardProps) {
  return (
    <Style.CardWrap key={`card-wrap-${id}`}>
      <Link
        id={`card-${id}`}
        to={ROUTES.CHARACTER.path}
        params={{ characterId: String(id) }}
        search={true}
      >
        <Style.CardImage src={image} alt={name} />
        <Typography as="h3" view="body-lg">
          {name}
        </Typography>
        <Typography view="body-sm" isRegular>
          Gender: {gender}
        </Typography>
        <Typography view="body-sm" isRegular>
          Location: {location.name}
        </Typography>
      </Link>
    </Style.CardWrap>
  );
}
