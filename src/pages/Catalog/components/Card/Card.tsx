import { Typography } from '~components';

import type { CardProps } from './types';
import * as Style from './styled';

export function Card({ id, image, name, gender, location }: CardProps) {
  return (
    <Style.CardWrap id={`card-${id}`}>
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
    </Style.CardWrap>
  );
}
