import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchCurrentWeather } from './fetch-current-weather';

const responseDto = {
  current: {
    time: 1_765_000_000,
    temperature_2m: 12.5,
    precipitation: 0.2,
    wind_speed_10m: 15.3,
    weather_code: 3,
  },
};

const fetchMock = vi.fn();
beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('fetchCurrentWeather', () => {
  it('fetches current weather with metric units', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(responseDto)));

    const result = await fetchCurrentWeather(46.48, 30.72, 'metric');

    expect(fetchMock).toHaveBeenCalledOnce();

    const [url] = fetchMock.mock.calls[0];
    const requestUrl = new URL(url);

    expect(requestUrl.origin + requestUrl.pathname).toBe('https://api.open-meteo.com/v1/forecast');
    expect(requestUrl.searchParams.get('latitude')).toBe('46.48');
    expect(requestUrl.searchParams.get('longitude')).toBe('30.72');
    expect(requestUrl.searchParams.get('current')).toBe(
      'temperature_2m,precipitation,wind_speed_10m,weather_code',
    );
    expect(requestUrl.searchParams.get('timeformat')).toBe('unixtime');
    expect(requestUrl.searchParams.get('temperature_unit')).toBe('celsius');
    expect(requestUrl.searchParams.get('precipitation_unit')).toBe('mm');
    expect(requestUrl.searchParams.get('wind_speed_unit')).toBe('kmh');

    expect(result).toEqual({
      temperature: 12.5,
      precipitation: 0.2,
      windSpeed: 15.3,
      code: 3,
      fetchedAt: 1_765_000_000_000,
      units: 'metric',
    });
  });
});

describe('fetchCurrentWeather with imperial units', () => {
  it('fetches current weather with imperial units', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(responseDto)));

    await fetchCurrentWeather(46.48, 30.72, 'imperial');

    const [url] = fetchMock.mock.calls[0];
    const requestUrl = new URL(url);

    expect(requestUrl.searchParams.get('temperature_unit')).toBe('fahrenheit');
    expect(requestUrl.searchParams.get('precipitation_unit')).toBe('inch');
    expect(requestUrl.searchParams.get('wind_speed_unit')).toBe('mph');
  });

  it('passes AbortSignal to fetch', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(responseDto)));

    const controller = new AbortController();

    await fetchCurrentWeather(46.48, 30.72, 'metric', controller.signal);

    expect(fetchMock).toHaveBeenCalledWith(expect.any(String), {
      signal: controller.signal,
    });
  });
});

describe('fetchCurrentWeather', () => {
  it('throws an error when the response is not ok', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));

    await expect(fetchCurrentWeather(46.48, 30.72, 'metric')).rejects.toThrow(
      'Weather request failed: 500',
    );
  });

  it('throws when the network request fails', async () => {
    fetchMock.mockRejectedValue(new Error('Network error'));

    await expect(fetchCurrentWeather(46.48, 30.72, 'metric')).rejects.toThrow('Network error');
  });

  it('throws when the response contains invalid JSON', async () => {
    fetchMock.mockResolvedValue(new Response('invalid JSON'));

    await expect(fetchCurrentWeather(46.48, 30.72, 'metric')).rejects.toThrow();
  });

  it('throws when the response has an invalid structure', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ current: {} })));

    await expect(fetchCurrentWeather(46.48, 30.72, 'metric')).rejects.toThrow(
      'Invalid weather response',
    );
  });
});
