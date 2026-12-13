export * from './weather';
import { TEMPERATURE_UNIT_PARAM } from '~constants';
import type { UnitsType, WeatherSnapshot } from '~types';

export type WeatherRequest = {
  latitude: number;
  longitude: number;
  units: UnitsType;
};

type OpenMeteoResponse = {
  current: { temperature_2m: number; weather_code: number };
};

export async function fetchWeather({
  latitude,
  longitude,
  units,
}: WeatherRequest): Promise<WeatherSnapshot> {
  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.searchParams.set('latitude', String(latitude));
  url.searchParams.set('longitude', String(longitude));
  url.searchParams.set('current', 'temperature_2m,weather_code');
  url.searchParams.set('temperature_unit', TEMPERATURE_UNIT_PARAM[units]);

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Weather request failed: ${response.status}`);

  const data = (await response.json()) as OpenMeteoResponse;
  return {
    temp: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}
