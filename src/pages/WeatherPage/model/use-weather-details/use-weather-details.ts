import { useEffect, useState } from 'react';
import type { DailyForecast } from '../../../../entities/weather/model/daily-forecast';
import { fetchDailyForecast } from '../../../../entities/weather/api/fetch-daily-forecast';
import type { SelectedLocation } from './selected-location';

interface UseWeatherDetailsResult {
  forecast: DailyForecast[];
  isLoading: boolean;
  error: string | null;
}

function getForecastErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Failed to load forecast';
}

async function loadForecast(
  selection: SelectedLocation,
  signal: AbortSignal,
  setForecast: (forecast: DailyForecast[]) => void,
  setIsLoading: (loading: boolean) => void,
  setError: (error: string | null) => void,
): Promise<void> {
  setIsLoading(true);
  setError(null);

  try {
    const data = await fetchDailyForecast(
      selection.location.latitude,
      selection.location.longitude,
      selection.units,
      signal,
    );

    if (signal.aborted) return;
    setForecast(data);
  } catch (error) {
    if (signal.aborted) return;

    setForecast([]);
    setError(getForecastErrorMessage(error));
  } finally {
    if (!signal.aborted) setIsLoading(false);
  }
}

export function useWeatherDetails(
  selectedLocation: SelectedLocation | null,
): UseWeatherDetailsResult {
  const [forecast, setForecast] = useState<DailyForecast[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedLocation) return;

    const controller = new AbortController();

    void loadForecast(selectedLocation, controller.signal, setForecast, setIsLoading, setError);

    return () => controller.abort();
  }, [selectedLocation]);

  return {
    forecast: selectedLocation ? forecast : [],
    isLoading: selectedLocation ? isLoading : false,
    error: selectedLocation ? error : null,
  };
}
