import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { DailyForecast } from '../../../../entities/weather/model/daily-forecast';
import { fetchDailyForecast } from '../../../../entities/weather/api/fetch-daily-forecast';
import type { SelectedLocation } from './selected-location';
import { useWeatherDetails } from './use-weather-details';
import type { GeocodingLocation } from '../../../../entities/location/model/types/geocoding-location.interface';

vi.mock('../../../../entities/weather/api/fetch-daily-forecast', () => ({
  fetchDailyForecast: vi.fn(),
}));

const fetchDailyForecastMock = vi.mocked(fetchDailyForecast);

function createDeferred<T>() {
  let resolvePromise!: (value: T | PromiseLike<T>) => void;
  let rejectPromise!: (reason?: unknown) => void;

  const promise = new Promise<T>((resolve, reject) => {
    resolvePromise = resolve;
    rejectPromise = reject;
  });

  return {
    promise,
    resolve: (value: T) => resolvePromise(value),
    reject: (reason?: unknown) => rejectPromise(reason),
  };
}

const location: GeocodingLocation = {
  id: 1,
  name: 'Odesa',
  country: 'Ukraine',
  region: 'Odesa Oblast',
  featureCode: 'PPLA',
  featureName: 'seat of a first-order administrative division',
  latitude: 46.48,
  longitude: 30.73,
};

const selectedLocation: SelectedLocation = {
  location,
  units: 'metric',
};

const forecast: DailyForecast[] = [
  {
    date: '2026-12-14',
    weatherCode: 3,
    temperatureMax: 8.5,
    temperatureMin: 2.1,
    precipitationSum: 0.2,
    windSpeedMax: 15.3,
    units: 'metric',
  },
];

describe('useWeatherDetails without selection', () => {
  it('returns an empty state when no location is selected', () => {
    const { result } = renderHook(() => useWeatherDetails(null));

    expect(result.current).toEqual({
      forecast: [],
      isLoading: false,
      error: null,
    });
    expect(fetchDailyForecastMock).not.toHaveBeenCalled();
  });
});

describe('useWeatherDetails loading', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('sets loading state while forecast is being fetched', () => {
    fetchDailyForecastMock.mockReturnValue(new Promise(() => {}));

    const { result, unmount } = renderHook(() => useWeatherDetails(selectedLocation));

    expect(result.current.isLoading).toBe(true);
    expect(result.current.error).toBe(null);

    unmount();
  });
});

describe('useWeatherDetails success', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('loads forecast for the selected location', async () => {
    fetchDailyForecastMock.mockResolvedValue(forecast);

    const { result } = renderHook(() => useWeatherDetails(selectedLocation));

    await act(async () => {});

    expect(fetchDailyForecastMock).toHaveBeenCalledWith(
      location.latitude,
      location.longitude,
      'metric',
      expect.any(AbortSignal),
    );
    expect(result.current).toEqual({
      forecast,
      isLoading: false,
      error: null,
    });
  });
});

describe('useWeatherDetails errors', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('handles an Error when forecast loading fails', async () => {
    fetchDailyForecastMock.mockRejectedValue(new Error('Forecast request failed'));

    const { result } = renderHook(() => useWeatherDetails(selectedLocation));

    await act(async () => {});

    expect(result.current).toEqual({
      forecast: [],
      isLoading: false,
      error: 'Forecast request failed',
    });
  });

  it('uses a fallback message for a non-Error failure', async () => {
    fetchDailyForecastMock.mockRejectedValue('Network failure');

    const { result } = renderHook(() => useWeatherDetails(selectedLocation));

    await act(async () => {});

    expect(result.current.error).toBe('Failed to load forecast');
    expect(result.current.forecast).toEqual([]);
    expect(result.current.isLoading).toBe(false);
  });
});

describe('useWeatherDetails unmount', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('aborts the active request on unmount', () => {
    let requestSignal: AbortSignal | undefined;

    fetchDailyForecastMock.mockImplementation((_latitude, _longitude, _units, signal) => {
      requestSignal = signal;
      return new Promise(() => {});
    });

    const { unmount } = renderHook(() => useWeatherDetails(selectedLocation));

    unmount();

    expect(requestSignal?.aborted).toBe(true);
  });
});

describe('useWeatherDetails location change', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('aborts the previous request when the selected location changes', async () => {
    let firstSignal: AbortSignal | undefined;

    fetchDailyForecastMock
      .mockImplementationOnce((_latitude, _longitude, _units, signal) => {
        firstSignal = signal;
        return new Promise(() => {});
      })
      .mockResolvedValueOnce(forecast);

    const { result, rerender } = renderHook(({ selection }) => useWeatherDetails(selection), {
      initialProps: { selection: selectedLocation },
    });

    const nextSelection: SelectedLocation = {
      ...selectedLocation,
      location: { ...location, id: 2, name: 'Kyiv' },
    };

    await act(() => {
      rerender({ selection: nextSelection });
    });

    expect(firstSignal?.aborted).toBe(true);
    expect(result.current.forecast).toEqual(forecast);
    expect(result.current.error).toBe(null);
  });
});

describe('useWeatherDetails aborted request', () => {
  it('ignores an error from an aborted request', async () => {
    const request = createDeferred<DailyForecast[]>();
    fetchDailyForecastMock.mockReturnValue(request.promise);

    const { result, unmount } = renderHook(() => useWeatherDetails(selectedLocation));

    expect(result.current.isLoading).toBe(true);

    unmount();

    await act(async () => {
      request.reject(new Error('Aborted request'));
      await request.promise.catch(() => {});
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.error).toBe(null);
    expect(result.current.forecast).toEqual([]);
  });
});

describe('useWeatherDetails stale response', () => {
  it('ignores a successful response from an aborted request', async () => {
    const firstRequest = createDeferred<DailyForecast[]>();
    const staleForecast = [{ ...forecast[0], date: '2026-12-15' }];

    fetchDailyForecastMock
      .mockReturnValueOnce(firstRequest.promise)
      .mockResolvedValueOnce(forecast);

    const { result, rerender } = renderHook(({ selection }) => useWeatherDetails(selection), {
      initialProps: { selection: selectedLocation },
    });

    const nextSelection: SelectedLocation = {
      ...selectedLocation,
      location: { ...location, id: 2, name: 'Kyiv' },
    };

    act(() => {
      rerender({ selection: nextSelection });
    });

    await act(async () => {
      firstRequest.resolve(staleForecast);
      await firstRequest.promise;
    });

    expect(result.current.forecast).toEqual(forecast);
    expect(result.current.error).toBe(null);
    expect(result.current.isLoading).toBe(false);
  });
});
