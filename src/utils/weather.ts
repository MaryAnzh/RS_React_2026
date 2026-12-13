import type { WeatherCondition } from '~types';

const DRIZZLE: WeatherCondition = { icon: 'rain', label: 'Drizzle' };
const RAIN: WeatherCondition = { icon: 'rain', label: 'Rain' };
const SNOW: WeatherCondition = { icon: 'snow', label: 'Snow' };
const THUNDERSTORM: WeatherCondition = {
  icon: 'thunderstorm',
  label: 'Thunderstorm',
};

export const WEATHER_FALLBACK: WeatherCondition = {
  icon: 'error',
  label: 'Unknown weather',
};

export const WEATHER_CONDITIONS: Partial<Record<number, WeatherCondition>> = {
  0: { icon: 'sunny', label: 'Clear sky' },
  1: { icon: 'partly-cloudy', label: 'Mainly clear' },
  2: { icon: 'partly-cloudy', label: 'Partly cloudy' },
  3: { icon: 'cloudy', label: 'Overcast' },
  45: { icon: 'fog', label: 'Fog' },
  48: { icon: 'fog', label: 'Rime fog' },
  51: DRIZZLE,
  53: DRIZZLE,
  55: DRIZZLE,
  61: RAIN,
  63: RAIN,
  65: RAIN,
  71: SNOW,
  73: SNOW,
  75: SNOW,
  95: THUNDERSTORM,
  96: THUNDERSTORM,
  99: THUNDERSTORM,
};
