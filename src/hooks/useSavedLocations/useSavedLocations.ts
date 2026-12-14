import { useCallback, type Dispatch } from 'react';

import { SAVED_LOCATIONS_KEY } from '~constants';
import { savedLocationsReducer, type SavedLocationsAction } from '~state';
import type { SavedLocation } from '~types';
import { isSavedLocationList } from '~utils';

import { useLocalStorage } from '../useLocalStorage/useLocalStorage';

export function useSavedLocations(): [SavedLocation[], Dispatch<SavedLocationsAction>] {
  const [locations, setLocations] = useLocalStorage<SavedLocation[]>(
    SAVED_LOCATIONS_KEY,
    [],
    isSavedLocationList,
  );

  const dispatch = useCallback(
    (action: SavedLocationsAction) => setLocations((prev) => savedLocationsReducer(prev, action)),
    [setLocations],
  );

  return [locations, dispatch];
}
