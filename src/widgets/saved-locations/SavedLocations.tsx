import type { Dispatch } from 'react';
import type { SavedLocation } from '../../entities/saved-location/model/saved-location';
import type { SavedLocationAction } from '../../entities/saved-location/model/saved-location-reducer';
import { SavedLocationCard } from './SavedLocationCard/SavedLocationCard';
import './SavedLocations.css';

interface SavedLocationsProps {
  locations: SavedLocation[];
  dispatch: Dispatch<SavedLocationAction>;
  onRemove: (id: string) => void;
}

export function SavedLocations({ locations, onRemove, dispatch }: SavedLocationsProps) {
  return (
    <section className="saved-locations">
      <h2>Saved locations</h2>

      {locations.length === 0 && <p>No saved locations yet.</p>}

      <ul>
        {locations.map((location) => (
          <SavedLocationCard
            key={location.id}
            location={location}
            dispatch={dispatch}
            onRemove={onRemove}
          />
        ))}
      </ul>
    </section>
  );
}
