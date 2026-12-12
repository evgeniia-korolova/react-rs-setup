import { Loader } from '../../../../shared/ui/Loader/Loader';
import type { LocationWeather } from '../../../location/model/location-weather';
import { formatWeatherValue } from '../../lib/format-weather-value';
import { getWeatherDescription } from '../../lib/get-weather-description';
import type { Units } from '../../model/units';
import './WeatherCard.css';

interface WeatherCardProps {
  result: LocationWeather;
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

export function WeatherCard({ result }: WeatherCardProps) {
  if (result.status === 'loading') {
    return (
      <output className="weather-card">
        <Loader size="small" />
        <span className="visually-hidden">Loading weather...</span>
      </output>
    );
  }

  if (result.status === 'error') {
    return (
      <div className="weather-card" role="alert">
        <p>😕 Weather data is unavailable</p>
        <p>Please try later</p>
      </div>
    );
  }

  if (!result.weather) return null;

  const { temperature, precipitation, windSpeed, units, code } = result.weather;
  const labels = getWeatherUnitLabels(units);
  const description = getWeatherDescription(code);

  return (
    <div className="weather-card">
      <p>
        Temperature: {formatWeatherValue(temperature)} {labels.temperature}
      </p>
      <p>
        Precipitation: {formatWeatherValue(precipitation)} {labels.precipitation}
      </p>
      <p>
        Wind: {formatWeatherValue(windSpeed)} {labels.windSpeed}
      </p>
      <p>{description}</p>
    </div>
  );
}
