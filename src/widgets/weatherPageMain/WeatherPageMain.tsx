import type { LocationWeather } from '../../entities/location/model/location-weather';
import type { GeocodingLocation } from '../../entities/location/model/types/geocoding-location.interface';
import { Loader } from '../../shared/ui/Loader/Loader';
import { LocationSearchResults } from '../location-search-results/ui/LocationSearchResults/LocationSearchResults';

interface WeatherPageMainProps {
  locations: LocationWeather[];
  isLoading: boolean;
  error: string | null;
  hasSearched: boolean;
  onSelect: (location: GeocodingLocation) => void;
}

export function WeatherPageMain({
  locations,
  isLoading,
  error,
  hasSearched,
  onSelect,
}: WeatherPageMainProps) {
  return (
    <section className="weather-page__results">
      {isLoading && (
        <output aria-label="Searching locations">
          <Loader />
          <span className="visually-hidden">Searching locations...</span>
        </output>
      )}

      {error && <p role="alert">{error}</p>}

      {hasSearched && !isLoading && !error && locations.length === 0 && (
        <p>No locations found. Try to change your query.</p>
      )}

      <LocationSearchResults results={locations} onSelect={onSelect} />
    </section>
  );
}
