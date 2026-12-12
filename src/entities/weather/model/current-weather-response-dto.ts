export interface CurrentWeatherDto {
  time: number;
  temperature_2m: number;
  precipitation: number;
  wind_speed_10m: number;
  weather_code: number;
}

export interface CurrentWeatherResponseDto {
  current: CurrentWeatherDto;
}
