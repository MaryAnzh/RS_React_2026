import { UNITS } from '~constants';
import type { FetchStatus, SavedLocation, UnitsType, WeatherSnapshot } from '~types';

const FETCH_STATUSES: readonly FetchStatus[] = ['idle', 'loading', 'success', 'error'];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isFetchStatus = (value: unknown): value is FetchStatus =>
  FETCH_STATUSES.some((status) => status === value);

const isUnits = (value: unknown): value is UnitsType =>
  Object.values(UNITS).some((units) => units === value);

const isWeatherSnapshot = (value: unknown): value is WeatherSnapshot =>
  isRecord(value) &&
  typeof value.temp === 'number' &&
  typeof value.code === 'number' &&
  typeof value.fetchedAt === 'number';

const isSavedLocation = (value: unknown): value is SavedLocation =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.name === 'string' &&
  typeof value.latitude === 'number' &&
  typeof value.longitude === 'number' &&
  isUnits(value.units) &&
  isFetchStatus(value.status) &&
  (value.weather === undefined || isWeatherSnapshot(value.weather)) &&
  (value.error === undefined || typeof value.error === 'string');

export const isSavedLocationList = (value: unknown): value is SavedLocation[] =>
  Array.isArray(value) && value.every((item) => isSavedLocation(item));
