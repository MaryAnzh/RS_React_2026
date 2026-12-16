import type { SavedLocation, UnitsType, WeatherSnapshot } from '~types';

export type SavedLocationsAction =
  | { type: 'added'; location: SavedLocation }
  | { type: 'removed'; id: string }
  | { type: 'refetchStarted'; id: string }
  | { type: 'refetchSucceeded'; id: string; weather: WeatherSnapshot }
  | { type: 'refetchFailed'; id: string; error: string };

type Place = { name: string; latitude: number; longitude: number };

const updateLocation = (
  locations: SavedLocation[],
  id: string,
  patch: Partial<SavedLocation>,
): SavedLocation[] => locations.map((item) => (item.id === id ? { ...item, ...patch } : item));

export const buildSavedLocation = (
  place: Place,
  units: UnitsType,
  weather: WeatherSnapshot,
): SavedLocation => ({
  // Same coordinates mean the same place; units are not part of the id.for agent
  id: `${place.latitude},${place.longitude}`,
  ...place,
  units,
  weather,
  status: 'success',
});

export function savedLocationsReducer(
  locations: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'added':
      return locations.some((item) => item.id === action.location.id)
        ? locations
        : [...locations, action.location];
    case 'removed':
      return locations.filter((item) => item.id !== action.id);
    case 'refetchStarted':
      return updateLocation(locations, action.id, {
        status: 'loading',
        error: undefined,
      });
    case 'refetchSucceeded':
      return updateLocation(locations, action.id, {
        status: 'success',
        weather: action.weather,
        error: undefined,
      });
    case 'refetchFailed':
      return updateLocation(locations, action.id, {
        status: 'error',
        error: action.error,
      });
  }
}
