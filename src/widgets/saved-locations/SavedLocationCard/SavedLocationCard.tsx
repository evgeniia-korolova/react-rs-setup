import type { Dispatch } from 'react';
import type { SavedLocation } from '../../../entities/saved-location/model/saved-location';
import type { SavedLocationAction } from '../../../entities/saved-location/model/saved-location-reducer';
import { useSavedLocationWeather } from './use-saved-location-weather';
import styles from './SavedLocationCard.module.css';
import { formatWeatherValue } from '../../../entities/weather/lib/format-weather-value';
import { getWeatherIcon } from '../../../entities/weather/lib/get-weather-icon';
import { getWeatherDescription } from '../../../entities/weather/lib/get-weather-description';

interface SavedLocationCardProps {
  location: SavedLocation;
  dispatch: Dispatch<SavedLocationAction>;
  onRemove: (id: string) => void;
}

interface WeatherDisplayData {
  temperature: string;
  icon: string;
  description: string;
  precipitation: string;
  windSpeed: string;
}

function getWeatherDisplayData(
  weather: NonNullable<SavedLocation['weather']>,
  units: SavedLocation['units'],
): WeatherDisplayData {
  const unitLabels = getUnitLabels(units);

  return {
    temperature: `${formatWeatherValue(weather.temperature)}${unitLabels.temperature}`,
    icon: getWeatherIcon(weather.code),
    description: getWeatherDescription(weather.code),
    precipitation: `${formatWeatherValue(weather.precipitation)} ${unitLabels.precipitation}`,
    windSpeed: `${formatWeatherValue(weather.windSpeed)} ${unitLabels.wind}`,
  };
}

function getUnitLabels(units: SavedLocation['units']) {
  return units === 'metric'
    ? { temperature: '°C', precipitation: 'mm', wind: 'km/h' }
    : { temperature: '°F', precipitation: 'in', wind: 'mph' };
}

interface WeatherDisplayProps {
  data: WeatherDisplayData;
}

function WeatherDisplay({ data }: WeatherDisplayProps) {
  return (
    <>
      <p className={styles.temperature}>{data.temperature}</p>

      <div className={styles.weatherSummary}>
        <span className={styles.icon} aria-hidden="true">
          {data.icon}
        </span>
        <p className={styles.condition}>{data.description}</p>
      </div>

      <dl className={styles.metrics}>
        <div>
          <dt className={styles.metricLabel}>Precipitation</dt>
          <dd className={styles.metricValue}>{data.precipitation}</dd>
        </div>
        <div>
          <dt className={styles.metricLabel}>Wind speed</dt>
          <dd className={styles.metricValue}>{data.windSpeed}</dd>
        </div>
      </dl>
    </>
  );
}

export function SavedLocationCard({ location, dispatch, onRemove }: SavedLocationCardProps) {
  useSavedLocationWeather(location, dispatch);
  const displayData = location.weather
    ? getWeatherDisplayData(location.weather, location.units)
    : null;

  return (
    <li className={styles.card}>
      <h3 className={styles.title}>{location.name}</h3>

      {location.status === 'loading' && <p className={styles.status}>Loading weather...</p>}

      {location.status === 'error' && (
        <p className={styles.error} role="alert">
          {location.error}
        </p>
      )}

      {location.status === 'success' && location.weather && displayData && (
        <WeatherDisplay data={displayData} />
      )}

      <div className={styles.actions}>
        <button
          type="button"
          onClick={() => dispatch({ type: 'refresh', id: location.id })}
          disabled={location.status === 'loading'}
        >
          Refresh
        </button>
        <button type="button" onClick={() => onRemove(location.id)}>
          Remove
        </button>
      </div>
    </li>
  );
}
