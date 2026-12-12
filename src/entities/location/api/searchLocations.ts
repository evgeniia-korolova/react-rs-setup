import { mapGeocodingLocation } from '../model/map-geocoding-location';
import type { GeocodingLocation } from '../model/types/geocoding-location.interface';
import { isLocationResponseDto } from '../model/validators/location-response-dto.validator';

const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export async function searchLocations(
  query: string,
  signal?: AbortSignal,
): Promise<GeocodingLocation[]> {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  const params = new URLSearchParams({
    name: trimmedQuery,
    count: '10',
    language: 'en',
    format: 'json',
  });

  const response = await fetch(`${GEOCODING_API_URL}?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Geocoding request failed: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!isLocationResponseDto(data)) {
    throw new Error('Invalid geocoding response');
  }

  return data.results.map(mapGeocodingLocation);
}
