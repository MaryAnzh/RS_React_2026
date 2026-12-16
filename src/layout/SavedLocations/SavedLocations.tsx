import { Button } from '~components';
import type { SavedLocation } from '~types';
import type { SavedLocationsProps } from './types';
import { useLocationRefetch } from '~hooks';

import { SavedLocationBody } from './components/SavedLocationBody';

import * as S from './styled';

function SavedLocationItem({
  location,
  dispatch,
}: {
  location: SavedLocation;
  dispatch: SavedLocationsProps['dispatch'];
}) {
  useLocationRefetch(location, dispatch);

  return (
    <S.Item>
      <SavedLocationBody location={location} />
      <S.Actions>
        <Button
          text="Refetch"
          aria-label={`Refetch ${location.name}`}
          disabled={location.status === 'loading'}
          onClick={() => dispatch({ type: 'refetchStarted', id: location.id })}
          colorVariant="ACCENT"
        />
        <Button
          text="Remove"
          aria-label={`Remove ${location.name}`}
          onClick={() => dispatch({ type: 'removed', id: location.id })}
          disabled={location.status === 'loading'}
          colorVariant="SECONDARY"
        />
      </S.Actions>
    </S.Item>
  );
}

export function SavedLocations({ locations, dispatch }: SavedLocationsProps) {
  if (locations.length === 0) return <S.Status>No saved locations yet.</S.Status>;

  return (
    <S.List>
      {locations.map((location) => (
        <SavedLocationItem key={location.id} location={location} dispatch={dispatch} />
      ))}
    </S.List>
  );
}
