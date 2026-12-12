import { describe, expect, it } from 'vitest';
import { getWeatherUnitParams } from './get-weather-unit-params';

describe('getWeatherUnitParams', () => {
  it('returns metric unit parameters', () => {
    expect(getWeatherUnitParams('metric')).toEqual({
      temperature_unit: 'celsius',
      precipitation_unit: 'mm',
      wind_speed_unit: 'kmh',
    });
  });

  it('returns imperial unit parameters', () => {
    expect(getWeatherUnitParams('imperial')).toEqual({
      temperature_unit: 'fahrenheit',
      precipitation_unit: 'inch',
      wind_speed_unit: 'mph',
    });
  });
});
