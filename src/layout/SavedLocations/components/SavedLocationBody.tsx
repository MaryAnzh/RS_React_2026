import type { SavedLocation } from '~types';

import { WeatherCard, WeatherCardWrap } from '../../WeatherCard';
import * as S from '../styled';

export function SavedLocationBody({ location }: { location: SavedLocation }) {
  if (location.status === 'loading') {
    return (
      <WeatherCardWrap>
        <S.Status as="output">{`Loading ${location.name}…`}</S.Status>
      </WeatherCardWrap>
    );
  }

  if (location.status === 'error') {
    return (
      <WeatherCardWrap>
        <S.Status role="alert">
          {`Could not load weather for ${location.name}. ${location.error ?? 'Could not load weather.'}`}
        </S.Status>
      </WeatherCardWrap>
    );
  }

  if (!location.weather) {
    return (
      <WeatherCardWrap>
        <S.Status>{`No data yet for ${location.name}.`}</S.Status>;
      </WeatherCardWrap>
    );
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
