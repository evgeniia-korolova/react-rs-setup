import type { Units } from '../model/units';
import type { Weather } from '../model/weather';
import { getWeatherUnitParams } from './get-weather-unit-params';
import { isCurrentWeatherResponseDto } from './is-current-weather-response-dto';
import { mapCurrentWeather } from './map-current-weather';

const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

export async function fetchCurrentWeather(
  latitude: number,
  longitude: number,
  units: Units,
  signal?: AbortSignal,
): Promise<Weather> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,precipitation,wind_speed_10m,weather_code',
    timeformat: 'unixtime',
    ...getWeatherUnitParams(units),
  });

  const response = await fetch(`${WEATHER_API_URL}?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Weather request failed: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!isCurrentWeatherResponseDto(data)) {
    throw new Error('Invalid weather response');
  }

  return mapCurrentWeather(data.current, units);
}
