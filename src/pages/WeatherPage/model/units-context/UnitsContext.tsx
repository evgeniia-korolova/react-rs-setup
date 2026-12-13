import { createContext } from 'react';
import type { Units } from '../../../../entities/weather/model/units';

interface UnitsContextValue {
  units: Units;
  setUnits: (units: Units) => void;
}

export const UnitsContext = createContext<UnitsContextValue | null>(null);
