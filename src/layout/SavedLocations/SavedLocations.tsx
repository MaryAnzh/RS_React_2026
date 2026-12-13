import { Button } from '~components';
import type { SavedLocation } from '~types';

import { WeatherCard } from '../WeatherCard';
import type { SavedLocationsProps } from './types';
import * as S from './styled';

function SavedLocationBody({ location }: { location: SavedLocation }) {
  if (location.status === 'loading') {
    return <S.Status as="output">{`Loading ${location.name}…`}</S.Status>;
  }

  if (location.status === 'error') {
    return (
      <S.Status role="alert">{`Could not load weather for ${location.name}: ${location.error ?? 'Could not load weather.'}.`}</S.Status>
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

export function SavedLocations({ locations, onRemove, onRefetch }: SavedLocationsProps) {
  if (locations.length === 0) {
    return <S.Status>No saved locations yet.</S.Status>;
  }

  return (
    <S.List>
      {locations.map((location) => (
        <S.Item key={location.id}>
          <SavedLocationBody location={location} />
          <S.Actions>
            <Button
              text="Refetch"
              aria-label={`Refetch ${location.name}`}
              onClick={() => onRefetch(location.id)}
            />
            <Button
              text="Remove"
              aria-label={`Remove ${location.name}`}
              onClick={() => onRemove(location.id)}
            />
          </S.Actions>
        </S.Item>
      ))}
    </S.List>
  );
}
