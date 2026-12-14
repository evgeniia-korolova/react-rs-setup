import type { GeocodingLocation } from '../../../../entities/location/model/types/geocoding-location.interface';
import type { Units } from '../../../../entities/weather/model/units';

export interface SelectedLocation {
  location: GeocodingLocation;
  units: Units;
}
