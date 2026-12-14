import { Icon, Typography } from '~components';
import { UNIT_SYMBOLS } from '~constants';
import { WEATHER_CONDITIONS, WEATHER_FALLBACK } from '~utils';

import type { WeatherCardProps } from './types';
import * as S from './styled';

export function WeatherCard({ city, temperature, code, units }: WeatherCardProps) {
  const condition = WEATHER_CONDITIONS[code] ?? WEATHER_FALLBACK;

  return (
    <S.WeatherCardWrap>
      <Typography as="h2" view="heading-sm">
        {city}
      </Typography>
      <Icon iconName={condition.icon} width={64} aria-label={condition.label} />
      <Typography view="heading-lg">{`${Math.round(temperature)}${UNIT_SYMBOLS[units]}`}</Typography>
    </S.WeatherCardWrap>
  );
}
