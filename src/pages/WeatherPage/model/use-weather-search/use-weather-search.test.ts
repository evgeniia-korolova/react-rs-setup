import { act, renderHook } from '@testing-library/react';
import { searchLocations } from '../../../../entities/location/api/searchLocations';
import { useWeatherSearch } from './use-weather-search';
import type { LocationWeather } from '../../../../entities/location/model/location-weather';
import type { GeocodingLocation } from '../../../../entities/location/model/types/geocoding-location.interface';
import { fetchLocationWeather } from '../../../../entities/weather/api/fetch-location-weather';

vi.mock('../../../../entities/location/api/searchLocations', () => ({
  searchLocations: vi.fn(),
}));

const searchLocationsMock = vi.mocked(searchLocations);

vi.mock('../../../../entities/weather/api/fetch-location-weather', () => ({
  fetchLocationWeather: vi.fn(),
}));

const fetchLocationWeatherMock = vi.mocked(fetchLocationWeather);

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

const weatherResult: LocationWeather = {
  location,
  weather: {
    temperature: 18,
    precipitation: 0,
    windSpeed: 12,
    code: 1,
    fetchedAt: Date.now(),
    units: 'metric',
  },
  status: 'success',
};

function createPendingSearch(onSignal: (signal: AbortSignal | undefined) => void) {
  return (_query: string, signal?: AbortSignal) => {
    onSignal(signal);
    return new Promise<GeocodingLocation[]>(() => {});
  };
}

describe('useWeatherSearch', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not search when query contains only whitespace', async () => {
    const { result } = renderHook(() => useWeatherSearch('metric'));

    await act(async () => {
      await result.current.handleSearch('   ');
    });

    expect(searchLocationsMock).not.toHaveBeenCalled();
    expect(result.current).toMatchObject({
      locations: [],
      isLoading: false,
      error: null,
      hasSearched: false,
    });
  });

  it('loads weather for found locations', async () => {
    searchLocationsMock.mockResolvedValue([location]);
    fetchLocationWeatherMock.mockResolvedValue(weatherResult);

    const { result } = renderHook(() => useWeatherSearch('metric'));

    await act(async () => {
      await result.current.handleSearch('Odesa');
    });

    expect(searchLocationsMock).toHaveBeenCalledWith('Odesa', expect.any(AbortSignal));
    expect(fetchLocationWeatherMock).toHaveBeenCalledWith(
      location,
      'metric',
      expect.any(AbortSignal),
    );
    expect(result.current).toMatchObject({
      locations: [weatherResult],
      isLoading: false,
      error: null,
      hasSearched: true,
    });
  });
});

describe('useWeatherSearch with empty results', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('handles an empty search result', async () => {
    searchLocationsMock.mockResolvedValue([]);

    const { result } = renderHook(() => useWeatherSearch('metric'));

    await act(async () => {
      await result.current.handleSearch('Atlantis');
    });

    expect(fetchLocationWeatherMock).not.toHaveBeenCalled();
    expect(result.current).toMatchObject({
      locations: [],
      isLoading: false,
      error: null,
      hasSearched: true,
    });
  });
});

describe('useWeatherSearch errors', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('handles a location search error', async () => {
    searchLocationsMock.mockRejectedValue(new Error('Location search failed'));

    const { result } = renderHook(() => useWeatherSearch('metric'));

    await act(async () => {
      await result.current.handleSearch('Odesa');
    });

    expect(result.current).toMatchObject({
      locations: [],
      isLoading: false,
      error: 'Location search failed',
      hasSearched: false,
    });
    expect(fetchLocationWeatherMock).not.toHaveBeenCalled();
  });

  it('uses a fallback message for a non-Error search failure', async () => {
    searchLocationsMock.mockRejectedValue('Network failure');

    const { result } = renderHook(() => useWeatherSearch('metric'));

    await act(async () => {
      await result.current.handleSearch('Odesa');
    });

    expect(result.current).toMatchObject({
      locations: [],
      isLoading: false,
      error: 'Failed to search locations',
      hasSearched: false,
    });
  });
});

describe('useWeatherSearch errors', () => {
  it('handles a weather loading error', async () => {
    searchLocationsMock.mockResolvedValue([location]);
    fetchLocationWeatherMock.mockRejectedValue(new Error('Weather request failed'));

    const { result } = renderHook(() => useWeatherSearch('metric'));

    await act(async () => {
      await result.current.handleSearch('Odesa');
    });

    expect(result.current).toMatchObject({
      locations: [
        {
          location,
          weather: null,
          status: 'error',
          error: 'Weather request failed',
        },
      ],
      isLoading: false,
      error: null,
      hasSearched: true,
    });
  });
});

describe('useWeatherSearch cancellation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('aborts the previous search when a new search starts', async () => {
    let firstSignal: AbortSignal | undefined;

    searchLocationsMock
      .mockImplementationOnce((_query, signal) => {
        firstSignal = signal;

        if (!signal) {
          return Promise.resolve([]);
        }

        return new Promise((resolve) => {
          signal.addEventListener('abort', () => resolve([]), {
            once: true,
          });
        });
      })
      .mockResolvedValueOnce([location]);

    fetchLocationWeatherMock.mockResolvedValue(weatherResult);

    const { result } = renderHook(() => useWeatherSearch('metric'));

    act(() => {
      void result.current.handleSearch('Odesa');
    });

    await act(async () => {
      await result.current.handleSearch('Kyiv');
    });

    expect(firstSignal?.aborted).toBe(true);
    expect(result.current.locations).toEqual([weatherResult]);
  });
});

describe('useWeatherSearch unmount', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('aborts the active search on unmount', () => {
    let searchSignal: AbortSignal | undefined;

    searchLocationsMock.mockImplementationOnce(
      createPendingSearch((signal) => {
        searchSignal = signal;
      }),
    );

    const { result, unmount } = renderHook(() => useWeatherSearch('metric'));

    act(() => {
      void result.current.handleSearch('Odesa');
    });

    unmount();

    expect(searchSignal?.aborted).toBe(true);
  });
});

describe('useWeatherSearch repeated query', () => {
  it('runs a new search when the same query is submitted again', () => {
    searchLocationsMock.mockResolvedValue([]);

    const { result } = renderHook(() => useWeatherSearch('metric'));

    act(() => {
      result.current.handleSearch('Odesa');
    });

    act(() => {
      result.current.handleSearch('Odesa');
    });

    expect(searchLocationsMock).toHaveBeenCalledTimes(2);
    expect(searchLocationsMock).toHaveBeenNthCalledWith(1, 'Odesa', expect.any(AbortSignal));
    expect(searchLocationsMock).toHaveBeenNthCalledWith(2, 'Odesa', expect.any(AbortSignal));
  });
});
