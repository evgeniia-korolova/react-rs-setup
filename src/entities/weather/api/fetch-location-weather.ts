import type { LocationWeather } from '../../location/model/location-weather';
import type { GeocodingLocation } from '../../location/model/types/geocoding-location.interface';
import type { Units } from '../model/units';
import { fetchCurrentWeather } from './fetch-current-weather';

export async function fetchLocationWeather(
  location: GeocodingLocation,
  units: Units,
  signal?: AbortSignal,
): Promise<LocationWeather> {
  try {
    const weather = await fetchCurrentWeather(location.latitude, location.longitude, units, signal);

    return {
      location,
      weather,
      status: 'success',
    };
  } catch (error) {
    if (signal?.aborted) {
      throw error;
    }
    return {
      location,
      weather: null,
      status: 'error',
      error: error instanceof Error ? error.message : 'Failed to load weather',
    };
  }
}
