import { useUnits } from '../../pages/WeatherPage/model/units-context/useUnits';
import { UnitsSwitcher } from '../../shared/ui/units-switcher/UnitsSwitcher';
import { LocationSearch } from '../location-search/LocationSearch/LocationSearch';
import styles from './WeatherPageHeader.module.css';

interface WeatherPageHeaderProps {
  onSearch: (query: string) => void;
}

export function WeatherPageHeader({ onSearch }: WeatherPageHeaderProps) {
  const { units, setUnits } = useUnits();

  return (
    <header className={styles.weatherPageHeader}>
      <h1 className={styles.title}>Weather Dashboard</h1>

      <section className={styles.actions}>
        <LocationSearch onSearch={onSearch} />
        <UnitsSwitcher units={units} onChange={setUnits} />
      </section>
    </header>
  );
}
