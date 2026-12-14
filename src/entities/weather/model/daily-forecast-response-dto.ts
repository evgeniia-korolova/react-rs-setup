export interface DailyForecastDto {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_sum: number[];
  wind_speed_10m_max: number[];
}

export interface DailyForecastResponseDto {
  daily: DailyForecastDto;
}
