import type { DailyForecast } from '../model/daily-forecast';
import type { Units } from '../model/units';
import { getWeatherUnitParams } from './get-weather-unit-params';
import { isDailyForecastResponseDto } from './is-daily-forecast-response-dto';
import { mapDailyForecast } from './map-daily-forecast';

const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

export async function fetchDailyForecast(
  latitude: number,
  longitude: number,
  units: Units,
  signal?: AbortSignal,
): Promise<DailyForecast[]> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max',
    forecast_days: '7',
    timeformat: 'iso8601',
    ...getWeatherUnitParams(units),
  });

  const response = await fetch(`${WEATHER_API_URL}?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Forecast request failed: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!isDailyForecastResponseDto(data)) {
    throw new Error('Invalid forecast response');
  }

  return mapDailyForecast(data.daily, units);
}
