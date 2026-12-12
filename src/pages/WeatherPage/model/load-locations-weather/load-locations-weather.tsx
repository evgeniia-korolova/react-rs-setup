import type { Dispatch, SetStateAction } from 'react';
import type { GeocodingLocation } from '../../../../entities/location/model/types/geocoding-location.interface';
import type { Units } from '../../../../entities/weather/model/units';
import type { LocationWeather } from '../../../../entities/location/model/location-weather';
import { fetchLocationWeather } from '../../../../entities/weather/api/fetch-location-weather';

function getWeatherErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Failed to load weather';
}

export async function loadLocationsWeather(
  foundLocations: GeocodingLocation[],
  controller: AbortController,
  searchUnits: Units,
  setLocations: Dispatch<SetStateAction<LocationWeather[]>>,
) {
  const initialResults: LocationWeather[] = foundLocations.map((location) => ({
    location,
    weather: null,
    status: 'loading',
  }));

  setLocations(initialResults);

  try {
    await Promise.all(
      foundLocations.map(async (location) => {
        const result = await fetchLocationWeather(location, searchUnits, controller.signal);

        if (controller.signal.aborted) return;

        setLocations((currentLocations) =>
          currentLocations.map((item) => (item.location.id === location.id ? result : item)),
        );
      }),
    );
  } catch (error) {
    if (controller.signal.aborted) return;

    const message = getWeatherErrorMessage(error);

    setLocations((currentLocations) =>
      currentLocations.map((item) =>
        item.status === 'loading' ? { ...item, status: 'error', error: message } : item,
      ),
    );
  }
}
