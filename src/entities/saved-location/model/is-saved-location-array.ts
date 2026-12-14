import type { Weather } from '../../weather/model/weather';
import type { SavedLocation } from './saved-location';

function isWeather(value: unknown): value is Weather {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return (
    'temperature' in value &&
    typeof value.temperature === 'number' &&
    'precipitation' in value &&
    typeof value.precipitation === 'number' &&
    'windSpeed' in value &&
    typeof value.windSpeed === 'number' &&
    'code' in value &&
    typeof value.code === 'number' &&
    'fetchedAt' in value &&
    typeof value.fetchedAt === 'number' &&
    'units' in value &&
    (value.units === 'metric' || value.units === 'imperial')
  );
}

function isSavedLocation(value: unknown): value is SavedLocation {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return (
    'id' in value &&
    typeof value.id === 'string' &&
    'name' in value &&
    typeof value.name === 'string' &&
    'latitude' in value &&
    typeof value.latitude === 'number' &&
    'longitude' in value &&
    typeof value.longitude === 'number' &&
    'units' in value &&
    (value.units === 'metric' || value.units === 'imperial') &&
    'status' in value &&
    ['idle', 'loading', 'success', 'error'].includes(String(value.status)) &&
    (!('weather' in value) || value.weather === undefined || isWeather(value.weather)) &&
    (!('error' in value) || value.error === undefined || typeof value.error === 'string')
  );
}

export function isSavedLocationArray(value: unknown): value is SavedLocation[] {
  return Array.isArray(value) && value.every((item) => isSavedLocation(item));
}
