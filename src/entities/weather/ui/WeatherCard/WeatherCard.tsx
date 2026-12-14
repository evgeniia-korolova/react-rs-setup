import { useUnits } from '../../../../pages/WeatherPage/model/units-context/useUnits';
import type { LocationWeather } from '../../../location/model/location-weather';
import {
  convertPrecipitation,
  convertTemperature,
  convertWindSpeed,
} from '../../lib/convert-units';

import { getWeatherDescription } from '../../lib/get-weather-description';
import { getWeatherIcon } from '../../lib/get-weather-icon';
import type { Units } from '../../model/units';
import './WeatherCard.css';
import { WeatherCardContent } from './WeatherCardContent';
import { WeatherCardError } from './WeatherCardError';
import { WeatherCardLoader } from './WeatherCardLoader';

interface WeatherCardProps {
  result: LocationWeather;
}

function getWeatherCardData(weather: NonNullable<LocationWeather['weather']>, displayUnits: Units) {
  const { temperature, precipitation, windSpeed, units, code } = weather;

  return {
    temperature: convertTemperature(temperature, units, displayUnits),
    precipitation: convertPrecipitation(precipitation, units, displayUnits),
    windSpeed: convertWindSpeed(windSpeed, units, displayUnits),
    description: getWeatherDescription(code),
    icon: getWeatherIcon(code),
  };
}

export function WeatherCard({ result }: WeatherCardProps) {
  const { units: displayUnits } = useUnits();

  if (result.status === 'loading') {
    return <WeatherCardLoader />;
  }

  if (result.status === 'error') {
    return <WeatherCardError />;
  }

  if (!result.weather) return null;

  const data = getWeatherCardData(result.weather, displayUnits);

  return (
    <div className="weather-card">
      <WeatherCardContent
        temperature={data.temperature}
        precipitation={data.precipitation}
        windSpeed={data.windSpeed}
        units={displayUnits}
        description={data.description}
        icon={data.icon}
      />
    </div>
  );
}
