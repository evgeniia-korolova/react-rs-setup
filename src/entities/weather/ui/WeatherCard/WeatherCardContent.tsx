import { formatWeatherValue } from '../../lib/format-weather-value';
import type { Units } from '../../model/units';

interface WeatherCardContentProps {
  temperature: number;
  precipitation: number;
  windSpeed: number;
  units: Units;
  description: string;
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
}: WeatherCardContentProps) {
  const labels = getWeatherUnitLabels(units);

  return (
    <>
      <div className="weather-card__item">
        <span className="weather-card__label">Temperature:</span>
        <span className="weather-card__value">
          {formatWeatherValue(temperature)} {labels.temperature}
        </span>
      </div>
      <div className="weather-card__item">
        <span className="weather-card__label">Precipitation:</span>
        <span className="weather-card__value">
          {formatWeatherValue(precipitation)} {labels.precipitation}
        </span>
      </div>
      <div className="weather-card__item">
        <span className="weather-card__label">Wind:</span>
        <span className="weather-card__value">
          {formatWeatherValue(windSpeed)} {labels.windSpeed}
        </span>
      </div>
      <p>{description}</p>
    </>
  );
}
