import { describe, expect, it, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import type { Dispatch } from 'react';
import type { SavedLocation } from '../../../entities/saved-location/model/saved-location';
import type { SavedLocationAction } from '../../../entities/saved-location/model/saved-location-reducer';
import type { Weather } from '../../../entities/weather/model/weather';
import { fetchCurrentWeather } from '../../../entities/weather/api/fetch-current-weather';
import { useSavedLocationWeather } from './use-saved-location-weather';

vi.mock('../../../entities/weather/api/fetch-current-weather', () => ({
  fetchCurrentWeather: vi.fn(),
}));

const weather: Weather = {
  temperature: 20,
  precipitation: 0,
  windSpeed: 5,
  code: 1,
  fetchedAt: 1_765_000_000,
  units: 'metric',
};

const location: SavedLocation = {
  id: 'location-1',
  name: 'Odesa',
  latitude: 46.48,
  longitude: 30.73,
  units: 'metric',
  status: 'loading',
};

const dispatch = vi.fn<Dispatch<SavedLocationAction>>();

let rejectRequest: (error: Error) => void;
let requestFinished: () => void;

function createRejectedRequest(): Promise<Weather> {
  return new Promise<Weather>((_resolve, reject) => {
    rejectRequest = reject;
  }).catch((error: unknown) => {
    requestFinished();
    throw error;
  });
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('useSavedLocationWeather - loading', () => {
  it('does not fetch weather when location is not loading', () => {
    const idleLocation = { ...location, status: 'idle' as const };

    renderHook(() => useSavedLocationWeather(idleLocation, dispatch));

    expect(fetchCurrentWeather).not.toHaveBeenCalled();
  });

  it('fetches weather with location coordinates and units', () => {
    vi.mocked(fetchCurrentWeather).mockResolvedValue(weather);

    renderHook(() => useSavedLocationWeather(location, dispatch));

    expect(fetchCurrentWeather).toHaveBeenCalledWith(
      location.latitude,
      location.longitude,
      location.units,
      expect.any(AbortSignal),
    );
  });
});

describe('useSavedLocationWeather - success', () => {
  it('dispatches refreshSuccess when request succeeds', async () => {
    vi.mocked(fetchCurrentWeather).mockResolvedValue(weather);

    renderHook(() => useSavedLocationWeather(location, dispatch));

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith({
        type: 'refreshSuccess',
        id: location.id,
        weather,
      });
    });
  });

  it('does not dispatch when successful request is aborted', async () => {
    vi.mocked(fetchCurrentWeather).mockImplementation(
      (_latitude, _longitude, _units, signal) =>
        new Promise<Weather>((resolve) => {
          signal?.addEventListener('abort', () => resolve(weather));
        }),
    );

    const { unmount } = renderHook(() => useSavedLocationWeather(location, dispatch));

    unmount();
    await Promise.resolve();

    expect(dispatch).not.toHaveBeenCalled();
  });
});

describe('useSavedLocationWeather - error', () => {
  it('dispatches refreshError when request fails', async () => {
    vi.mocked(fetchCurrentWeather).mockRejectedValue(new Error('Network error'));

    renderHook(() => useSavedLocationWeather(location, dispatch));

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith({
        type: 'refreshError',
        id: location.id,
        error: 'Network error',
      });
    });
  });

  it('uses fallback message when request rejects with a non-Error value', async () => {
    vi.mocked(fetchCurrentWeather).mockRejectedValue('Network error');

    renderHook(() => useSavedLocationWeather(location, dispatch));

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith({
        type: 'refreshError',
        id: location.id,
        error: 'Failed to load weather',
      });
    });
  });
});

describe('useSavedLocationWeather - aborted request', () => {
  it('does not dispatch when request is aborted on unmount', async () => {
    const finished = new Promise<void>((resolve) => {
      requestFinished = resolve;
    });
    vi.mocked(fetchCurrentWeather).mockImplementation(createRejectedRequest);

    const { unmount } = renderHook(() => useSavedLocationWeather(location, dispatch));

    unmount();
    rejectRequest(new Error('Aborted'));

    await finished;
    await Promise.resolve();

    expect(dispatch).not.toHaveBeenCalled();
  });
});
