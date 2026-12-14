import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchCurrentWeather } from './fetch-current-weather';
import { fetchLocationWeather } from './fetch-location-weather';

vi.mock('./fetch-current-weather', () => ({
  fetchCurrentWeather: vi.fn(),
}));

const fetchCurrentWeatherMock = vi.mocked(fetchCurrentWeather);

const location = {
  id: 123,
  name: 'Odesa',
  country: 'Ukraine',
  region: 'Odesa',
  featureCode: 'PPLA',
  featureName: 'Administrative centre',
  latitude: 46.48,
  longitude: 30.72,
};

const weather = {
  temperature: 12.5,
  precipitation: 0.2,
  windSpeed: 15.3,
  code: 3,
  fetchedAt: 1_765_000_000_000,
  units: 'metric' as const,
};

afterEach(() => {
  vi.clearAllMocks();
});

describe('fetchLocationWeather', () => {
  describe('failed request', () => {
    it('returns error status when weather request fails', async () => {
      fetchCurrentWeatherMock.mockRejectedValue(new Error('Network error'));

      const result = await fetchLocationWeather(location, 'metric');

      expect(result).toEqual({
        location,
        weather: null,
        status: 'error',
        error: 'Network error',
      });
    });

    it('returns fallback message for non-Error rejection', async () => {
      fetchCurrentWeatherMock.mockRejectedValue('Unexpected failure');

      const result = await fetchLocationWeather(location, 'metric');

      expect(result.error).toBe('Failed to load weather');
    });
  });

  describe('aborted request', () => {
    it('rethrows the error when the signal is aborted', async () => {
      const controller = new AbortController();
      const abortError = new Error('Aborted');

      fetchCurrentWeatherMock.mockRejectedValue(abortError);
      controller.abort();

      await expect(fetchLocationWeather(location, 'metric', controller.signal)).rejects.toBe(
        abortError,
      );
    });
  });
});

describe('successful request', () => {
  it('returns location with loaded weather', async () => {
    fetchCurrentWeatherMock.mockResolvedValue(weather);

    const result = await fetchLocationWeather(location, 'metric');

    expect(fetchCurrentWeatherMock).toHaveBeenCalledWith(
      location.latitude,
      location.longitude,
      'metric',
      undefined,
    );
    expect(result).toEqual({
      location,
      weather,
      status: 'success',
    });
  });
});
