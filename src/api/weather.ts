import { TEMPERATURE_UNIT_PARAM } from '~constants';
import type { UnitsType, WeatherSnapshot } from '~types';
import { getValidated } from './request';

export type WeatherRequest = {
  latitude: number;
  longitude: number;
  units: UnitsType;
};

type OpenMeteoResponse = {
  current: { temperature_2m: number; weather_code: number };
};

export async function fetchWeather(
  { latitude, longitude, units }: WeatherRequest,
  signal?: AbortSignal,
): Promise<WeatherSnapshot> {
  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.searchParams.set('latitude', String(latitude));
  url.searchParams.set('longitude', String(longitude));
  url.searchParams.set('current', 'temperature_2m,weather_code');
  url.searchParams.set('temperature_unit', TEMPERATURE_UNIT_PARAM[units]);

  const data = await getValidated<OpenMeteoResponse>(
    url,
    (value): value is OpenMeteoResponse =>
      typeof value === 'object' &&
      value !== null &&
      'current' in value &&
      typeof value.current === 'object' &&
      value.current !== null &&
      'temperature_2m' in value.current &&
      typeof value.current.temperature_2m === 'number' &&
      'weather_code' in value.current &&
      typeof value.current.weather_code === 'number',
    signal,
  );

  return {
    temp: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}
