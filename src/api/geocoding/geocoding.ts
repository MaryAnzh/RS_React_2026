import { getValidated, isRecord, RequestError } from '../request';

export type Place = { name: string; latitude: number; longitude: number };
type GeocodingResponse = { results?: Place[] };

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

const isPlace = (value: unknown): value is Place =>
  isRecord(value) &&
  typeof value.name === 'string' &&
  typeof value.latitude === 'number' &&
  typeof value.longitude === 'number';

const isGeocodingResponse = (value: unknown): value is GeocodingResponse =>
  isRecord(value) &&
  (value.results === undefined || (Array.isArray(value.results) && value.results.every(isPlace)));

export async function geocodeCity(city: string, signal?: AbortSignal): Promise<Place> {
  const url = new URL(GEOCODING_URL);
  url.searchParams.set('name', city);
  url.searchParams.set('count', '1');

  const data = await getValidated<GeocodingResponse>(url, isGeocodingResponse, signal);
  const [first] = data.results ?? [];
  if (!first) throw new RequestError('city-not-found', `City not found: ${city}`);
  return {
    name: first.name,
    latitude: first.latitude,
    longitude: first.longitude,
  };
}
