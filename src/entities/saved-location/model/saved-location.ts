import type { Units } from '../../weather/model/units';
import type { Weather } from '../../weather/model/weather';
import type { Status } from './status';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: Weather;
  status: Status;
  error?: string;
}
