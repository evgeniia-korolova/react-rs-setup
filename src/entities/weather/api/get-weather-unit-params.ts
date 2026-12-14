import type { Units } from '../model/units';

export interface WeatherUnitParams {
  temperature_unit: 'celsius' | 'fahrenheit';
  precipitation_unit: 'mm' | 'inch';
  wind_speed_unit: 'kmh' | 'mph';
}

const METRIC_PARAMS = {
  temperature_unit: 'celsius',
  precipitation_unit: 'mm',
  wind_speed_unit: 'kmh',
} satisfies WeatherUnitParams;

const IMPERIAL_PARAMS = {
  temperature_unit: 'fahrenheit',
  precipitation_unit: 'inch',
  wind_speed_unit: 'mph',
} satisfies WeatherUnitParams;

export function getWeatherUnitParams(units: Units): WeatherUnitParams {
  return units === 'metric' ? METRIC_PARAMS : IMPERIAL_PARAMS;
}
