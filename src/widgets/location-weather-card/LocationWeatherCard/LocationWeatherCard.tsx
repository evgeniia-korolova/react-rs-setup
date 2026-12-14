import type { LocationWeather } from '../../../entities/location/model/location-weather';
import { LocationCard } from '../../../entities/location/ui/LocationCard/LocationCard';
import { WeatherCard } from './../../../entities/weather/ui/WeatherCard/WeatherCard';
import './LocationWeatherCard.css';

interface LocationWeatherCardProps {
  result: LocationWeather;
}

export function LocationWeatherCard({ result }: LocationWeatherCardProps) {
  return (
    <article className="location-weather-card">
      <LocationCard location={result.location} />
      <WeatherCard result={result} />
    </article>
  );
}
