import { useWeatherSearch } from '../WeatherPage/model/use-weather-search/use-weather-search';
import { useState } from 'react';
import type { GeocodingLocation } from '../../entities/location/model/types/geocoding-location.interface';
import type { Units } from '../../entities/weather/model/units';

import { WeatherPageHeader } from '../../widgets/weatherPageHeader/WeatherPageHeader';
import { WeatherPageMain } from '../../widgets/weatherPageMain/WeatherPageMain';
import { UnitsContext } from './model/units-context/UnitsContext';
import type { SelectedLocation } from './model/use-weather-details/selected-location';
import { useWeatherDetails } from './model/use-weather-details/use-weather-details';
import type { SavedLocation } from '../../entities/saved-location/model/saved-location';
import './WeatherPage.css';

interface WeatherPageProps {
  savedLocations: SavedLocation[];
  onSaveLocation: (location: SavedLocation) => void;
  onRemove: (id: string) => void;
}

export function WeatherPage({ savedLocations, onSaveLocation, onRemove }: WeatherPageProps) {
  const [selectedLocation, setSelectedLocation] = useState<SelectedLocation | null>(null);
  const [currentUnits, setCurrentUnits] = useState<Units>('metric');
  const { locations, isLoading, error, hasSearched, handleSearch } = useWeatherSearch(currentUnits);

  const {
    forecast,
    isLoading: isForecastLoading,
    error: forecastError,
  } = useWeatherDetails(selectedLocation);

  const handleSelect = (location: GeocodingLocation): void => {
    setSelectedLocation({
      location,
      units: currentUnits,
    });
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
          forecast={forecast}
          isForecastLoading={isForecastLoading}
          forecastError={forecastError}
          selectedLocation={selectedLocation?.location ?? null}
          savedLocations={savedLocations}
          onSaveLocation={onSaveLocation}
          onRemove={onRemove}
          currentUnits={currentUnits}
        />
      </UnitsContext.Provider>
    </main>
  );
}
