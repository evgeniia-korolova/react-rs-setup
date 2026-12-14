import { Loader } from '../../../../shared/ui/Loader/Loader';

export function WeatherCardLoader() {
  return (
    <output className="weather-card">
      <Loader size="small" />
      <span className="visually-hidden">Loading weather...</span>
    </output>
  );
}
