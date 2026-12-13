import type { LocationWeather } from '../../../../entities/location/model/location-weather';
import type { GeocodingLocation } from '../../../../entities/location/model/types/geocoding-location.interface';

import { LocationWeatherCard } from '../../../location-weather-card/LocationWeatherCard/LocationWeatherCard';
import './LocationSearchResults.css';

interface LocationSearchResultsProps {
  results: LocationWeather[];
  onSelect: (location: GeocodingLocation) => void;
}

export function LocationSearchResults({ results, onSelect }: LocationSearchResultsProps) {
  if (results.length === 0) return null;

  return (
    <ul className="location-search-results">
      {results.map((result) => (
        <li className="location-search-results__item" key={result.location.id}>
          <LocationWeatherCard result={result} />
          <div className="location-search-results__actions">
            <button onClick={() => onSelect(result.location)}>See details</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
