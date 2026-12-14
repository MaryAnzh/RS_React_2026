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
          onClick={() => dispatch({ type: 'refetchStarted', id: location.id })}
        />
        <Button
          text="Remove"
          aria-label={`Remove ${location.name}`}
          onClick={() => dispatch({ type: 'removed', id: location.id })}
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
