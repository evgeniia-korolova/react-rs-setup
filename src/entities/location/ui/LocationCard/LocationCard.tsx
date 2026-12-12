import type { GeocodingLocation } from '../../model/types/geocoding-location.interface';

interface LocationCardProps {
  location: GeocodingLocation;
}

export function LocationCard({ location }: LocationCardProps) {
  return (
    <div className="location-card">
      <h2 className="location-card__name">{location.name}</h2>
      <p className="location-card__region">{location.region}</p>
      <p className="location-card__country">{location.country}</p>
    </div>
  );
}
