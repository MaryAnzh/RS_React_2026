import type { SavedLocation } from '~types';

import { WeatherCard } from '../../WeatherCard';
import * as S from '../styled';

export function SavedLocationBody({ location }: { location: SavedLocation }) {
  if (location.status === 'loading') {
    return <S.Status as="output">{`Loading ${location.name}…`}</S.Status>;
  }

  if (location.status === 'error') {
    return (
      <S.Status role="alert">{`Could not load weather for ${location.name}. ${location.error ?? 'Could not load weather.'}`}</S.Status>
    );
  }

  if (!location.weather) {
    return <S.Status>{`No data yet for ${location.name}.`}</S.Status>;
  }

  return (
    <WeatherCard
      city={location.name}
      temperature={location.weather.temp}
      code={location.weather.code}
      units={location.units}
    />
  );
}
