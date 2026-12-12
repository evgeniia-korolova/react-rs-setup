import type { CurrentWeatherResponseDto } from '../model/current-weather-response-dto';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isCurrentWeatherResponseDto(value: unknown): value is CurrentWeatherResponseDto {
  if (!isRecord(value) || !isRecord(value.current)) {
    return false;
  }

  const { time, temperature_2m, precipitation, wind_speed_10m, weather_code } = value.current;

  return (
    typeof time === 'number' &&
    Number.isFinite(time) &&
    typeof temperature_2m === 'number' &&
    Number.isFinite(temperature_2m) &&
    typeof precipitation === 'number' &&
    Number.isFinite(precipitation) &&
    typeof wind_speed_10m === 'number' &&
    Number.isFinite(wind_speed_10m) &&
    typeof weather_code === 'number' &&
    Number.isFinite(weather_code)
  );
}
