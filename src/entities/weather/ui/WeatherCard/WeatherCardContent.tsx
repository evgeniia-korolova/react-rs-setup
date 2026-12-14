import { formatWeatherValue } from '../../lib/format-weather-value';
import type { Units } from '../../model/units';
import styles from './WeatherCardContent.module.css';

interface WeatherCardContentProps {
  temperature: number;
  precipitation: number;
  windSpeed: number;
  units: Units;
  description: string;
  icon: string;
}

function getWeatherUnitLabels(units: Units) {
  return units === 'metric'
    ? {
        temperature: '°C',
        precipitation: 'mm',
        windSpeed: 'km/h',
      }
    : {
        temperature: '°F',
        precipitation: 'in',
        windSpeed: 'mph',
      };
}

export function WeatherCardContent({
  temperature,
  precipitation,
  windSpeed,
  units,
  description,
  icon,
}: WeatherCardContentProps) {
  const labels = getWeatherUnitLabels(units);

  return (
    <div className={styles.weatherCardContent}>
      <div className={styles.weatherCardCondition}>
        <span className={styles.weatherCardIcon} aria-hidden="true">
          {icon}
        </span>
        <p className={styles.weatherCardDescription}>{description}</p>
      </div>

      <dl className={styles.weatherCardMetrics}>
        <div className={styles.weatherCardItem}>
          <dt className={styles.weatherCardLabel}>Temperature</dt>
          <dd className={styles.weatherCardValue}>
            {formatWeatherValue(temperature)} {labels.temperature}
          </dd>
        </div>

        <div className={styles.weatherCardItem}>
          <dt className={styles.weatherCardLabel}>Precipitation</dt>
          <dd className={styles.weatherCardValue}>
            {formatWeatherValue(precipitation)} {labels.precipitation}
          </dd>
        </div>

        <div className={styles.weatherCardItem}>
          <dt className={styles.weatherCardLabel}>Wind</dt>
          <dd className={styles.weatherCardValue}>
            {formatWeatherValue(windSpeed)} {labels.windSpeed}
          </dd>
        </div>
      </dl>
    </div>
  );
}
