import { useEffect, type Dispatch } from 'react';

import { fetchWeather } from '~api';
import type { SavedLocation } from '~types';
import { type SavedLocationsAction, errorMessage } from '~state';

export function useLocationRefetch(
  location: SavedLocation,
  dispatch: Dispatch<SavedLocationsAction>,
) {
  useEffect(() => {
    if (location.status !== 'loading') return;
    const controller = new AbortController();

    fetchWeather(
      {
        latitude: location.latitude,
        longitude: location.longitude,
        units: location.units,
      },
      controller.signal,
    )
      .then((weather) => {
        if (!controller.signal.aborted)
          dispatch({ type: 'refetchSucceeded', id: location.id, weather });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        dispatch({
          type: 'refetchFailed',
          id: location.id,
          error: errorMessage(error),
        });
      });

    return () => controller.abort();
  }, [
    location.status,
    location.id,
    location.latitude,
    location.longitude,
    location.units,
    dispatch,
  ]);
}
