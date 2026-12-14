import { useEffect } from 'react';
import type { Dispatch } from 'react';
import type { SavedLocation } from '../../../entities/saved-location/model/saved-location';
import type { SavedLocationAction } from '../../../entities/saved-location/model/saved-location-reducer';
import { fetchCurrentWeather } from '../../../entities/weather/api/fetch-current-weather';

export function useSavedLocationWeather(
  location: SavedLocation,
  dispatch: Dispatch<SavedLocationAction>,
): void {
  useEffect(() => {
    if (location.status !== 'loading') {
      return;
    }

    const controller = new AbortController();

    fetchCurrentWeather(location.latitude, location.longitude, location.units, controller.signal)
      .then((weather) => {
        if (!controller.signal.aborted) {
          dispatch({ type: 'refreshSuccess', id: location.id, weather });
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          dispatch({
            type: 'refreshError',
            id: location.id,
            error: error instanceof Error ? error.message : 'Failed to load weather',
          });
        }
      });

    return () => controller.abort();
  }, [
    location.id,
    location.latitude,
    location.longitude,
    location.units,
    location.status,
    dispatch,
  ]);
}
