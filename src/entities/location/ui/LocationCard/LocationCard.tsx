import type { GeocodingLocation } from '../../model/types/geocoding-location.interface';

import styles from './LocationCard.module.css';

interface LocationCardProps {
  location: GeocodingLocation;
}

export function LocationCard({ location }: LocationCardProps) {
  return (
    <div className={styles.locationCard}>
      <h2 className={styles.locationCardName}>{location.name}</h2>

      <div className={styles.locationCardDetails}>
        <p className={styles.locationCardRegion}>{location.region} region</p>
        <p className={styles.locationCardCountry}>{location.country}</p>
      </div>
    </div>
  );
}
