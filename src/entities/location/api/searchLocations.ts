import type { LocationDto } from '../model/types/location-dto';
import { isLocationResponseDto } from '../model/validators/location-response-dto.validator';

const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export async function searchLocations(query: string): Promise<LocationDto[]> {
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

  const response = await fetch(`${GEOCODING_API_URL}?${params}`);

  if (!response.ok) {
    throw new Error(`Geocoding request failed: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!isLocationResponseDto(data)) {
    throw new Error('Invalid geocoding response');
  }

  return data.results;
}
