import { isRecord } from '../../location/model/validators/is-record.validator';
import type { DailyForecastResponseDto } from '../model/daily-forecast-response-dto';

function isFiniteNumberArray(value: unknown): value is number[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === 'number' && Number.isFinite(item))
  );
}

export function isDailyForecastResponseDto(value: unknown): value is DailyForecastResponseDto {
  if (!isRecord(value) || !isRecord(value.daily)) {
    return false;
  }

  const {
    time,
    weather_code,
    temperature_2m_max,
    temperature_2m_min,
    precipitation_sum,
    wind_speed_10m_max,
  } = value.daily;

  if (
    !Array.isArray(time) ||
    !time.every((item) => typeof item === 'string' && item.length > 0) ||
    !isFiniteNumberArray(weather_code) ||
    !isFiniteNumberArray(temperature_2m_max) ||
    !isFiniteNumberArray(temperature_2m_min) ||
    !isFiniteNumberArray(precipitation_sum) ||
    !isFiniteNumberArray(wind_speed_10m_max)
  ) {
    return false;
  }

  const length = time.length;

  return (
    weather_code.length === length &&
    temperature_2m_max.length === length &&
    temperature_2m_min.length === length &&
    precipitation_sum.length === length &&
    wind_speed_10m_max.length === length
  );
}
