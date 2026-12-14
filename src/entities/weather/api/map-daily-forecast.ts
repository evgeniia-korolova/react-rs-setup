import type { DailyForecast } from '../model/daily-forecast';
import type { DailyForecastDto } from '../model/daily-forecast-response-dto';
import type { Units } from '../model/units';

export function mapDailyForecast(dto: DailyForecastDto, units: Units): DailyForecast[] {
  return dto.time.map((date, index) => ({
    date,
    weatherCode: dto.weather_code[index],
    temperatureMax: dto.temperature_2m_max[index],
    temperatureMin: dto.temperature_2m_min[index],
    precipitationSum: dto.precipitation_sum[index],
    windSpeedMax: dto.wind_speed_10m_max[index],
    units,
  }));
}
