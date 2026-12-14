import type { GeocodingLocation } from '../../entities/location/model/types/geocoding-location.interface';
import type { DailyForecast } from '../../entities/weather/model/daily-forecast';
import { WeatherForecastCard } from '../../entities/weather/ui/WeatherForecastCard/WeatherForecastCard';
import styles from './WeatherDetails.module.css';

interface WeatherDetailsProps {
  location: GeocodingLocation;
  forecast: DailyForecast[];
  isLoading: boolean;
  error: string | null;
}

export function WeatherDetails({ location, forecast, isLoading, error }: WeatherDetailsProps) {
  return (
    <section className="weather-details">
      <h2>{location.name}</h2>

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
