import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchDailyForecast } from './fetch-daily-forecast';

const responseDto = {
  daily: {
    time: ['2026-12-14', '2026-12-15'],
    weather_code: [3, 61],
    temperature_2m_max: [8.5, 7.2],
    temperature_2m_min: [2.1, 1.5],
    precipitation_sum: [0.2, 1.4],
    wind_speed_10m_max: [15.3, 18.6],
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

describe('fetchDailyForecast with metric units', () => {
  it('fetches daily forecast with metric units', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(responseDto)));

    const result = await fetchDailyForecast(46.48, 30.72, 'metric');

    expect(fetchMock).toHaveBeenCalledOnce();

    const [url] = fetchMock.mock.calls[0];
    const requestUrl = new URL(url);

    expect(requestUrl.origin + requestUrl.pathname).toBe('https://api.open-meteo.com/v1/forecast');
    expect(requestUrl.searchParams.get('latitude')).toBe('46.48');
    expect(requestUrl.searchParams.get('longitude')).toBe('30.72');
    expect(requestUrl.searchParams.get('daily')).toBe(
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max',
    );
    expect(requestUrl.searchParams.get('forecast_days')).toBe('7');
    expect(requestUrl.searchParams.get('timeformat')).toBe('iso8601');
    expect(requestUrl.searchParams.get('temperature_unit')).toBe('celsius');
    expect(requestUrl.searchParams.get('precipitation_unit')).toBe('mm');
    expect(requestUrl.searchParams.get('wind_speed_unit')).toBe('kmh');

    expect(result[0]).toEqual({
      date: '2026-12-14',
      weatherCode: 3,
      temperatureMax: 8.5,
      temperatureMin: 2.1,
      precipitationSum: 0.2,
      windSpeedMax: 15.3,
      units: 'metric',
    });
  });
});

describe('fetchDailyForecast with imperial units', () => {
  it('fetches daily forecast with imperial units', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(responseDto)));

    await fetchDailyForecast(46.48, 30.72, 'imperial');

    const [url] = fetchMock.mock.calls[0];
    const requestUrl = new URL(url);

    expect(requestUrl.searchParams.get('temperature_unit')).toBe('fahrenheit');
    expect(requestUrl.searchParams.get('precipitation_unit')).toBe('inch');
    expect(requestUrl.searchParams.get('wind_speed_unit')).toBe('mph');
  });

  it('passes AbortSignal to fetch', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(responseDto)));

    const controller = new AbortController();

    await fetchDailyForecast(46.48, 30.72, 'metric', controller.signal);

    expect(fetchMock).toHaveBeenCalledWith(expect.any(String), {
      signal: controller.signal,
    });
  });
});

describe('fetchDailyForecast errors', () => {
  it('throws an error when the response is not ok', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));

    await expect(fetchDailyForecast(46.48, 30.72, 'metric')).rejects.toThrow(
      'Forecast request failed: 500',
    );
  });

  it('throws when the network request fails', async () => {
    fetchMock.mockRejectedValue(new Error('Network error'));

    await expect(fetchDailyForecast(46.48, 30.72, 'metric')).rejects.toThrow('Network error');
  });

  it('throws when the response contains invalid JSON', async () => {
    fetchMock.mockResolvedValue(new Response('invalid JSON'));

    await expect(fetchDailyForecast(46.48, 30.72, 'metric')).rejects.toThrow();
  });

  it('throws when the response has an invalid structure', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ daily: {} })));

    await expect(fetchDailyForecast(46.48, 30.72, 'metric')).rejects.toThrow(
      'Invalid forecast response',
    );
  });
});
