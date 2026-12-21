import { Typography } from '~components';

import type { DetailProps } from './types';
import * as Style from './styled';

export function Detail({ id, name, image, gender, location }: DetailProps) {
  return (
    <Style.DetailWrap id={`detail-${id}`}>
      <Style.DetailImage src={image} alt={name} />
      <Typography as="h3" view="body-lg">
        {name}
      </Typography>
      <Typography as="span" view="body-sm" isRegular>
        Gender: {gender}
      </Typography>
      <Typography as="span" view="body-sm" isRegular>
        Location: {location.name}
      </Typography>
    </Style.DetailWrap>
  );
}
