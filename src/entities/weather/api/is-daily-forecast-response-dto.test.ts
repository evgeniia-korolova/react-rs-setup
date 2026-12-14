import { describe, expect, it } from 'vitest';
import { isDailyForecastResponseDto } from './is-daily-forecast-response-dto';

const validResponse = {
  daily: {
    time: ['2026-12-14', '2026-12-15'],
    weather_code: [3, 61],
    temperature_2m_max: [8.5, 7.2],
    temperature_2m_min: [2.1, 1.5],
    precipitation_sum: [0.2, 1.4],
    wind_speed_10m_max: [15.3, 18.6],
  },
};

describe('isDailyForecastResponseDto', () => {
  it('returns true for a valid API response', () => {
    expect(isDailyForecastResponseDto(validResponse)).toBe(true);
  });

  it('returns true for empty arrays', () => {
    const response = {
      daily: {
        time: [],
        weather_code: [],
        temperature_2m_max: [],
        temperature_2m_min: [],
        precipitation_sum: [],
        wind_speed_10m_max: [],
      },
    };

    expect(isDailyForecastResponseDto(response)).toBe(true);
  });
});

describe('invalid root and daily values', () => {
  it.each([null, undefined, 42, 'response', []])('returns false for invalid root: %s', (value) => {
    expect(isDailyForecastResponseDto(value)).toBe(false);
  });

  it.each([null, undefined, 42, 'daily', []])('returns false for invalid daily: %s', (daily) => {
    expect(isDailyForecastResponseDto({ daily })).toBe(false);
  });
});

describe('invalid time values', () => {
  it('returns false when time is not an array', () => {
    const response = {
      daily: { ...validResponse.daily, time: '2026-12-14' },
    };

    expect(isDailyForecastResponseDto(response)).toBe(false);
  });

  it.each([{ time: [''] }, { time: [1] }, { time: ['2026-12-14', null] }])(
    'returns false when time contains invalid values',
    ({ time }) => {
      const response = {
        daily: { ...validResponse.daily, time },
      };

      expect(isDailyForecastResponseDto(response)).toBe(false);
    },
  );
});

describe('invalid numeric arrays', () => {
  it.each([
    'weather_code',
    'temperature_2m_max',
    'temperature_2m_min',
    'precipitation_sum',
    'wind_speed_10m_max',
  ])('returns false when %s is not an array', (field) => {
    const response = {
      daily: { ...validResponse.daily, [field]: 'invalid' },
    };

    expect(isDailyForecastResponseDto(response)).toBe(false);
  });

  it.each([
    'weather_code',
    'temperature_2m_max',
    'temperature_2m_min',
    'precipitation_sum',
    'wind_speed_10m_max',
  ])('returns false when %s contains a non-finite number', (field) => {
    const response = {
      daily: { ...validResponse.daily, [field]: [NaN] },
    };

    expect(isDailyForecastResponseDto(response)).toBe(false);
  });
});

describe('array lengths', () => {
  it('returns false when arrays have different lengths', () => {
    const response = {
      daily: {
        ...validResponse.daily,
        wind_speed_10m_max: [15.3],
      },
    };

    expect(isDailyForecastResponseDto(response)).toBe(false);
  });
});
