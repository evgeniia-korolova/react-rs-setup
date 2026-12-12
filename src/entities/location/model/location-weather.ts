import type { Weather } from '../../weather/model/weather';
import type { GeocodingLocation } from './types/geocoding-location.interface';

export type LocationWeatherStatus = 'loading' | 'success' | 'error';
export interface LocationWeather {
  location: GeocodingLocation;
  weather: Weather | null;
  status: LocationWeatherStatus;
  error?: string;
}
