import type { LocationWeather } from '../../../../entities/location/model/location-weather';
import { LocationWeatherCard } from '../../../location-weather-card/LocationWeatherCard/LocationWeatherCard';
import './LocationSearchResults.css';

interface LocationSearchResultsProps {
  results: LocationWeather[];
}

export function LocationSearchResults({ results }: LocationSearchResultsProps) {
  if (results.length === 0) return null;

  return (
    <ul className="location-search-results">
      {results.map((result) => (
        <li className="location-search-results__item" key={result.location.id}>
          <LocationWeatherCard result={result} />
        </li>
      ))}
    </ul>
  );
}
