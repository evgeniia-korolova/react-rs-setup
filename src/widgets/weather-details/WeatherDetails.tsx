import type { GeocodingLocation } from '../../entities/location/model/types/geocoding-location.interface';
import type { SavedLocation } from '../../entities/saved-location/model/saved-location';
import type { DailyForecast } from '../../entities/weather/model/daily-forecast';
import type { Units } from '../../entities/weather/model/units';
import { WeatherForecastCard } from '../../entities/weather/ui/WeatherForecastCard/WeatherForecastCard';
import styles from './WeatherDetails.module.css';

interface WeatherDetailsProps {
  location: GeocodingLocation;
  forecast: DailyForecast[];
  isLoading: boolean;
  error: string | null;
  savedLocations: SavedLocation[];
  onSaveLocation: (location: SavedLocation) => void;
  onRemove: (id: string) => void;
  currentUnits: Units;
}

function createSavedLocation(
  location: GeocodingLocation,
  savedLocation: SavedLocation | undefined,
  units: Units,
): SavedLocation {
  return {
    id: savedLocation?.id ?? crypto.randomUUID(),
    name: location.name,
    latitude: location.latitude,
    longitude: location.longitude,
    units,
    weather: savedLocation?.weather,
    status: savedLocation?.status ?? 'idle',
    error: savedLocation?.error,
  };
}

function findSavedLocation(
  locations: SavedLocation[],
  location: GeocodingLocation,
): SavedLocation | undefined {
  return locations.find(
    (item) => item.latitude === location.latitude && item.longitude === location.longitude,
  );
}

interface WeatherDetailsActionsProps {
  savedLocation: SavedLocation | undefined;
  hasUnitChanges: boolean;
  onSave: () => void;
  onRemove: (id: string) => void;
}

function WeatherDetailsActions({
  savedLocation,
  hasUnitChanges,
  onSave,
  onRemove,
}: WeatherDetailsActionsProps) {
  return (
    <div className={styles.weatherDetailsActions}>
      {!savedLocation && (
        <button type="button" onClick={onSave}>
          Save location
        </button>
      )}
      {savedLocation && hasUnitChanges && (
        <button type="button" onClick={onSave}>
          Save changes
        </button>
      )}
      {savedLocation && (
        <button type="button" onClick={() => onRemove(savedLocation.id)}>
          Remove
        </button>
      )}
    </div>
  );
}

export function WeatherDetails({
  location,
  forecast,
  isLoading,
  error,
  savedLocations,
  onSaveLocation,
  onRemove,
  currentUnits,
}: WeatherDetailsProps) {
  const savedLocation = findSavedLocation(savedLocations, location);
  const hasUnitChanges = savedLocation?.units !== currentUnits;
  const handleSave = (): void => {
    onSaveLocation(createSavedLocation(location, savedLocation, currentUnits));
  };

  return (
    <section className={styles.weatherDetails}>
      <div className={styles.weatherDetailsHeader}>
        <h2 className={styles.weatherDetailsTitle}>{location.name}</h2>
        <WeatherDetailsActions
          savedLocation={savedLocation}
          hasUnitChanges={hasUnitChanges}
          onSave={handleSave}
          onRemove={onRemove}
        />
      </div>

      {isLoading && <p>Loading forecast...</p>}
      {error && <p role="alert">{error}</p>}

      {!isLoading && !error && (
        <ul className={styles.weatherDetailsForecast}>
          {forecast.map((day) => (
            <WeatherForecastCard key={day.date} day={day} />
          ))}
        </ul>
      )}
    </section>
  );
}
