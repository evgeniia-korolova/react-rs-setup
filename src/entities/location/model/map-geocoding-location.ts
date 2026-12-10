import { getFeatureName } from './get-feature-name';
import type { GeocodingLocation } from './types/geocoding-location.interface';
import type { LocationDto } from './types/location-dto';

export function mapGeocodingLocation(data: LocationDto): GeocodingLocation {
  return {
    id: data.id,
    name: data.name,
    latitude: data.latitude,
    longitude: data.longitude,
    country: data.country,
    region: data.admin1 ?? '—',
    featureCode: data.feature_code,
    featureName: getFeatureName(data.feature_code),
  };
}
