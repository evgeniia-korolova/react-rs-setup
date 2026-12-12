import { LocationSearch } from '../../widgets/location-search/LocationSearch/LocationSearch';

import { Loader } from '../../shared/ui/Loader/Loader';

import { LocationSearchResults } from '../../widgets/location-search-results/ui/LocationSearchResults/LocationSearchResults';

import { useWeatherSearch } from '../WeatherPage/model/use-weather-search/use-weather-search';

export function WeatherPage() {
  const { locations, isLoading, error, hasSearched, handleSearch } = useWeatherSearch();

  return (
    <main className="weather-page">
      <h1>Weather Dashboard</h1>

      <section className="weather-page__search">
        <LocationSearch onSearch={handleSearch} />
      </section>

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

        <LocationSearchResults results={locations} />
      </section>

      <section className="weather-page__saved">Saved locations</section>
    </main>
  );
}
