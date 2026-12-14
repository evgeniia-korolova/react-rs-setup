import { describe, expect, it } from 'vitest';
import { mapDailyForecast } from './map-daily-forecast';

describe('mapDailyForecast', () => {
  it('maps API response to the DailyForecast model', () => {
    const dto = {
      time: ['2026-12-14', '2026-12-15'],
      weather_code: [3, 61],
      temperature_2m_max: [8.5, 7.2],
      temperature_2m_min: [2.1, 1.5],
      precipitation_sum: [0.2, 1.4],
      wind_speed_10m_max: [15.3, 18.6],
    };

    expect(mapDailyForecast(dto, 'metric')).toEqual([
      {
        date: '2026-12-14',
        weatherCode: 3,
        temperatureMax: 8.5,
        temperatureMin: 2.1,
        precipitationSum: 0.2,
        windSpeedMax: 15.3,
        units: 'metric',
      },
      {
        date: '2026-12-15',
        weatherCode: 61,
        temperatureMax: 7.2,
        temperatureMin: 1.5,
        precipitationSum: 1.4,
        windSpeedMax: 18.6,
        units: 'metric',
      },
    ]);
  });
});

describe('mapDailyForecast units', () => {
  it('preserves imperial units', () => {
    const dto = {
      time: ['2026-12-14'],
      weather_code: [0],
      temperature_2m_max: [54.5],
      temperature_2m_min: [40.1],
      precipitation_sum: [0.1],
      wind_speed_10m_max: [9.5],
    };

    expect(mapDailyForecast(dto, 'imperial')[0].units).toBe('imperial');
  });
});

describe('mapDailyForecast empty response', () => {
  it('returns an empty array when there are no forecast days', () => {
    const dto = {
      time: [],
      weather_code: [],
      temperature_2m_max: [],
      temperature_2m_min: [],
      precipitation_sum: [],
      wind_speed_10m_max: [],
    };

    expect(mapDailyForecast(dto, 'metric')).toEqual([]);
  });
});
