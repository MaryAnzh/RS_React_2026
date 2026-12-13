import type { UnitsType } from './units';

export type FetchStatus = 'idle' | 'loading' | 'success' | 'error';

export type WeatherSnapshot = {
  temp: number;
  code: number;
  fetchedAt: number;
};

export type SavedLocation = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: UnitsType;
  weather?: WeatherSnapshot;
  status: FetchStatus;
  error?: string;
};
