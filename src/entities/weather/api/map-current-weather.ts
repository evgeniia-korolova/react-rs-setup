import type { CurrentWeatherDto } from '../model/current-weather-response-dto';
import type { Units } from '../model/units';
import type { Weather } from '../model/weather';

export function mapCurrentWeather(dto: CurrentWeatherDto, units: Units): Weather {
  return {
    temperature: dto.temperature_2m,
    precipitation: dto.precipitation,
    windSpeed: dto.wind_speed_10m,
    code: dto.weather_code,
    fetchedAt: dto.time * 1000,
    units,
  };
}
