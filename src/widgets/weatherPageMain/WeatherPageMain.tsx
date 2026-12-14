import type { LocationWeather } from '../../entities/location/model/location-weather';
import type { GeocodingLocation } from '../../entities/location/model/types/geocoding-location.interface';
import type { DailyForecast } from '../../entities/weather/model/daily-forecast';
import { Loader } from '../../shared/ui/Loader/Loader';
import { LocationSearchResults } from '../location-search-results/ui/LocationSearchResults/LocationSearchResults';
import { WeatherDetails } from '../weather-details/WeatherDetails';

interface WeatherPageMainProps {
  locations: LocationWeather[];
  isLoading: boolean;
  error: string | null;
  hasSearched: boolean;
  onSelect: (location: GeocodingLocation) => void;
  forecast: DailyForecast[];
  isForecastLoading: boolean;
  forecastError: string | null;
  selectedLocation: GeocodingLocation | null;
}

export function WeatherPageMain({
  locations,
  isLoading,
  error,
  hasSearched,
  onSelect,
  selectedLocation,
  forecast,
  isForecastLoading,
  forecastError,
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

      <LocationSearchResults
        results={locations}
        onSelect={onSelect}
        selectedLocationId={selectedLocation?.id ?? null}
      />
      {selectedLocation && (
        <WeatherDetails
          location={selectedLocation}
          forecast={forecast}
          isLoading={isForecastLoading}
          error={forecastError}
        />
      )}
    </section>
  );
}
