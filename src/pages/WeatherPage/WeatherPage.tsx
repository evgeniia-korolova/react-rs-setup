import { useWeatherSearch } from '../WeatherPage/model/use-weather-search/use-weather-search';
import { useState } from 'react';
import type { GeocodingLocation } from '../../entities/location/model/types/geocoding-location.interface';
import type { Units } from '../../entities/weather/model/units';

import { WeatherPageHeader } from '../../widgets/weatherPageHeader/WeatherPageHeader';
import { WeatherPageMain } from '../../widgets/weatherPageMain/WeatherPageMain';
import { UnitsContext } from './model/units-context/UnitsContext';

export function WeatherPage() {
  const [selectedLocation, setSelectedLocation] = useState<GeocodingLocation | null>(null);

  const [currentUnits, setCurrentUnits] = useState<Units>('metric');

  const { locations, isLoading, error, hasSearched, handleSearch } = useWeatherSearch(currentUnits);

  const handleSelect = (location: GeocodingLocation): void => {
    setSelectedLocation(location);
    console.log(selectedLocation);
  };

  return (
    <main className="weather-page">
      <UnitsContext.Provider
        value={{
          units: currentUnits,
          setUnits: setCurrentUnits,
        }}
      >
        <WeatherPageHeader onSearch={handleSearch} />

        <WeatherPageMain
          locations={locations}
          isLoading={isLoading}
          error={error}
          hasSearched={hasSearched}
          onSelect={handleSelect}
        />
      </UnitsContext.Provider>

      <section className="weather-page__saved">Saved locations</section>
    </main>
  );
}
