import { useUnits } from '../../../../pages/WeatherPage/model/units-context/useUnits';
import {
  convertPrecipitation,
  convertTemperature,
  convertWindSpeed,
} from '../../lib/convert-units';
import { formatWeatherValue } from '../../lib/format-weather-value';
import { getWeatherDescription } from '../../lib/get-weather-description';
import { getWeatherIcon } from '../../lib/get-weather-icon';
import type { DailyForecast } from '../../model/daily-forecast';
import styles from './WeatherForecastCard.module.css';

interface WeatherForecastCardProps {
  day: DailyForecast;
}

export function WeatherForecastCard({ day }: WeatherForecastCardProps) {
  const { units } = useUnits();

  const temperatureMin = convertTemperature(day.temperatureMin, day.units, units);
  const temperatureMax = convertTemperature(day.temperatureMax, day.units, units);
  const precipitation = convertPrecipitation(day.precipitationSum, day.units, units);
  const windSpeed = convertWindSpeed(day.windSpeedMax, day.units, units);

  const labels =
    units === 'metric'
      ? { temperature: '°C', precipitation: 'mm', wind: 'km/h' }
      : { temperature: '°F', precipitation: 'in', wind: 'mph' };

  return (
    <li className={styles.day}>
      <h3 className={styles.date}>{day.date}</h3>

      <span className={styles.icon} aria-hidden="true">
        {getWeatherIcon(day.weatherCode)}
      </span>

      <p className={styles.condition}>{getWeatherDescription(day.weatherCode)}</p>

      <p className={styles.temperature}>
        {formatWeatherValue(temperatureMin)} {labels.temperature}
        {' / '}
        {formatWeatherValue(temperatureMax)} {labels.temperature}
      </p>

      <dl className={styles.metrics}>
        <div>
          <dt>Precipitation</dt>
          <dd>
            {formatWeatherValue(precipitation)} {labels.precipitation}
          </dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>
            {formatWeatherValue(windSpeed)} {labels.wind}
          </dd>
        </div>
      </dl>
    </li>
  );
}
