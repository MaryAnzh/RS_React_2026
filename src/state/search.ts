import { fetchWeather, geocodeCity, RequestError, type RequestErrorKind } from '~api';
import type { UnitsType, WeatherSnapshot } from '~types';

export type SearchState =
  | { status: 'idle' }
  | { status: 'loading' }
  | {
      status: 'success';
      city: string;
      units: UnitsType;
      weather: WeatherSnapshot;
    }
  | { status: 'error'; message: string };

const MESSAGES: Record<RequestErrorKind, string> = {
  network: 'Check your connection and try again.',
  http: 'The weather service is unavailable. Try again later.',
  'city-not-found': 'City not found. Check the spelling.',
  'bad-json': 'Unexpected answer from the weather service.',
};

export const errorMessage = (error: unknown): string =>
  error instanceof RequestError ? MESSAGES[error.kind] : 'Something went wrong. Try again.';

export const loadWeather = async (
  city: string,
  units: UnitsType,
  signal: AbortSignal,
): Promise<SearchState> => {
  try {
    const place = await geocodeCity(city, signal);
    const weather = await fetchWeather({ ...place, units }, signal);
    return { status: 'success', city: place.name, units, weather };
  } catch (error) {
    return { status: 'error', message: errorMessage(error) };
  }
};
