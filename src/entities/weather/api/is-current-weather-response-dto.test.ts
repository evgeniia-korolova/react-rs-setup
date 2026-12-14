import { describe, expect, it } from 'vitest';
import { isCurrentWeatherResponseDto } from './is-current-weather-response-dto';

const validResponse = {
  current: {
    time: 1_765_000_000,
    temperature_2m: 12.5,
    precipitation: 0.2,
    wind_speed_10m: 15.3,
    weather_code: 3,
  },
};

describe('isCurrentWeatherResponseDto', () => {
  it('returns true for a valid response', () => {
    expect(isCurrentWeatherResponseDto(validResponse)).toBe(true);
  });

  it('returns false for null', () => {
    expect(isCurrentWeatherResponseDto(null)).toBe(false);
  });

  it('returns false for an array', () => {
    expect(isCurrentWeatherResponseDto([])).toBe(false);
  });

  it('returns false when current is missing', () => {
    expect(isCurrentWeatherResponseDto({})).toBe(false);
  });
});

describe('isCurrentWeatherResponseDto', () => {
  it('returns false when current is not an object', () => {
    expect(isCurrentWeatherResponseDto({ current: null })).toBe(false);
    expect(isCurrentWeatherResponseDto({ current: [] })).toBe(false);
    expect(isCurrentWeatherResponseDto({ current: 'invalid' })).toBe(false);
  });

  it.each(['time', 'temperature_2m', 'precipitation', 'wind_speed_10m', 'weather_code'])(
    'returns false when %s is missing',
    (field) => {
      const current = { ...validResponse.current };
      delete current[field as keyof typeof current];

      expect(isCurrentWeatherResponseDto({ current })).toBe(false);
    },
  );

  it.each(['time', 'temperature_2m', 'precipitation', 'wind_speed_10m', 'weather_code'])(
    'returns false when %s is not a number',
    (field) => {
      const current = { ...validResponse.current, [field]: '12' };

      expect(isCurrentWeatherResponseDto({ current })).toBe(false);
    },
  );

  it.each(['time', 'temperature_2m', 'precipitation', 'wind_speed_10m', 'weather_code'])(
    'returns false when %s is not finite',
    (field) => {
      const current = { ...validResponse.current, [field]: Number.NaN };

      expect(isCurrentWeatherResponseDto({ current })).toBe(false);
    },
  );
});
