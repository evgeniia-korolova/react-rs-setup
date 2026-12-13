import type { Units } from '../../../entities/weather/model/units';
import styles from './UnitsSwitcher.module.css';

interface UnitsSwitcherProps {
  units: Units;
  onChange: (units: Units) => void;
}

export function UnitsSwitcher({ units, onChange }: UnitsSwitcherProps) {
  return (
    <fieldset className={styles.switcher} aria-label="Temperature units">
      <button
        className={styles.button}
        type="button"
        aria-pressed={units === 'metric'}
        onClick={() => onChange('metric')}
      >
        °C
      </button>

      <button
        className={styles.button}
        type="button"
        aria-pressed={units === 'imperial'}
        onClick={() => onChange('imperial')}
      >
        °F
      </button>
    </fieldset>
  );
}
