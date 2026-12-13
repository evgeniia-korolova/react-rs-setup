import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type RefObject,
  type SetStateAction,
} from 'react';
import type { LocationWeather } from '../../../../entities/location/model/location-weather';
import type { Units } from '../../../../entities/weather/model/units';
import { loadLocationsWeather } from '../load-locations-weather/load-locations-weather';
import type { GeocodingLocation } from '../../../../entities/location/model/types/geocoding-location.interface';
import { searchLocations } from '../../../../entities/location/api/searchLocations';
import { normalizeSearchQuery } from '../normalize-search/normalize-search-query';

function getSearchErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Failed to search locations';
}

async function loadFoundLocations(
  foundLocations: GeocodingLocation[] | null,
  controller: AbortController,
  units: Units,
  setHasSearched: Dispatch<SetStateAction<boolean>>,
  setLocations: Dispatch<SetStateAction<LocationWeather[]>>,
) {
  if (controller.signal.aborted || !foundLocations) return;

  setHasSearched(true);

  if (foundLocations.length === 0) return;

  await loadLocationsWeather(foundLocations, controller, units, setLocations);
}

async function executeWeatherSearch(
  query: string,
  units: Units,
  abortControllerRef: RefObject<AbortController | null>,
  setLocations: Dispatch<SetStateAction<LocationWeather[]>>,
  setIsLoading: Dispatch<SetStateAction<boolean>>,
  setError: Dispatch<SetStateAction<string | null>>,
  setHasSearched: Dispatch<SetStateAction<boolean>>,
) {
  const normalizedQuery = normalizeSearchQuery(query);

  if (!normalizedQuery) return;

  abortControllerRef.current?.abort();

  const controller = new AbortController();
  abortControllerRef.current = controller;

  setIsLoading(true);
  setError(null);
  setLocations([]);
  setHasSearched(false);

  let foundLocations: GeocodingLocation[] | null;

  try {
    foundLocations = await searchLocations(normalizedQuery, controller.signal);
  } catch (searchError) {
    if (controller.signal.aborted) return;

    setError(getSearchErrorMessage(searchError));
    return;
  } finally {
    if (abortControllerRef.current === controller) {
      setIsLoading(false);
    }
  }

  await loadFoundLocations(foundLocations, controller, units, setHasSearched, setLocations);
}

function abortCurrentSearch(abortControllerRef: RefObject<AbortController | null>) {
  abortControllerRef.current?.abort();
}

export function useWeatherSearch(units: Units) {
  const [locations, setLocations] = useState<LocationWeather[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => abortCurrentSearch(abortControllerRef);
  }, []);

  const handleSearch = useCallback(
    (query: string) =>
      executeWeatherSearch(
        query,
        units,
        abortControllerRef,
        setLocations,
        setIsLoading,
        setError,
        setHasSearched,
      ),
    [units],
  );

  return {
    locations,
    isLoading,
    error,
    hasSearched,
    handleSearch,
  };
}
