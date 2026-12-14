import type { LocationWeather } from '../../../../entities/location/model/location-weather';
import type { GeocodingLocation } from '../../../../entities/location/model/types/geocoding-location.interface';

import { LocationWeatherCard } from '../../../location-weather-card/LocationWeatherCard/LocationWeatherCard';
import styles from './LocationSearchResults.module.css';

interface LocationSearchResultsProps {
  results: LocationWeather[];
  onSelect: (location: GeocodingLocation) => void;
  selectedLocationId: number | null;
}

export function LocationSearchResults({
  results,
  onSelect,
  selectedLocationId,
}: LocationSearchResultsProps) {
  if (results.length === 0) return null;

  return (
    <ul className={styles.list} data-selected={selectedLocationId !== null}>
      {results.map((result) => {
        const isSelected = result.location.id === selectedLocationId;

        return (
          <li className={styles.item} key={result.location.id} data-selected={isSelected}>
            <LocationWeatherCard result={result} />

            <button
              className={styles.action}
              onClick={() => onSelect(result.location)}
              aria-pressed={isSelected}
            >
              {isSelected ? 'Selected' : 'See details'}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
