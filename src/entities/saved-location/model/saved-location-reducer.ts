import type { Units } from '../../weather/model/units';
import type { Weather } from '../../weather/model/weather';
import type { SavedLocation } from './saved-location';

export type SavedLocationAction =
  | { type: 'add'; location: SavedLocation }
  | { type: 'remove'; id: string }
  | { type: 'updateUnits'; id: string; units: Units }
  | { type: 'refresh'; id: string }
  | { type: 'refreshSuccess'; id: string; weather: Weather }
  | { type: 'refreshError'; id: string; error: string };

function updateLocation(
  state: SavedLocation[],
  id: string,
  update: (location: SavedLocation) => SavedLocation,
): SavedLocation[] {
  return state.map((location) => (location.id === id ? update(location) : location));
}

function addLocation(state: SavedLocation[], location: SavedLocation): SavedLocation[] {
  const alreadySaved = state.some(
    (item) => item.latitude === location.latitude && item.longitude === location.longitude,
  );

  return alreadySaved ? state : [...state, location];
}

export function savedLocationReducer(
  state: SavedLocation[],
  action: SavedLocationAction,
): SavedLocation[] {
  switch (action.type) {
    case 'add':
      return addLocation(state, action.location);
    case 'remove':
      return state.filter((location) => location.id !== action.id);
    case 'updateUnits':
      return updateLocation(state, action.id, (location) => ({
        ...location,
        units: action.units,
        weather: undefined,
        status: 'loading',
        error: undefined,
      }));
    case 'refresh':
      return updateLocation(state, action.id, (location) => ({
        ...location,
        status: 'loading',
        error: undefined,
      }));
    case 'refreshSuccess':
      return updateLocation(state, action.id, (location) => ({
        ...location,
        weather: action.weather,
        status: 'success',
        error: undefined,
      }));
    case 'refreshError':
      return updateLocation(state, action.id, (location) => ({
        ...location,
        status: 'error',
        error: action.error,
      }));
    default:
      return state;
  }
}
