import { WeatherPage } from './pages/WeatherPage/WeatherPage';

import './App.css';
import { ErrorBoundary } from './shared/ui/errorBoundary/ErrorBoundary';
import type { SavedLocation } from './entities/saved-location/model/saved-location';
import { useLocalStorage } from './shared/lib/use-local-storage/use-local-storage';
import { isSavedLocationArray } from './entities/saved-location/model/is-saved-location-array';
import {
  savedLocationReducer,
  type SavedLocationAction,
} from './entities/saved-location/model/saved-location-reducer';
import { SavedLocations } from './widgets/saved-locations/SavedLocations';
import { useSyncLocalStorage } from './shared/lib/use-local-storage/use-sync-local-storage';
import { useReducer, useState } from 'react';

const SAVED_LOCATIONS_KEY = 'saved-locations';

function restoreLocations(locations: SavedLocation[]): SavedLocation[] {
  return locations.map((location) =>
    location.status === 'loading' ? { ...location, status: 'idle' as const } : location,
  );
}

function addSavedLocation(
  dispatch: React.Dispatch<SavedLocationAction>,
  location: SavedLocation,
): void {
  dispatch({
    type: 'add',
    location: {
      ...location,
      status: 'loading',
    },
  });
}

function AppContent() {
  const [storedLocations, setStoredLocations] = useLocalStorage<SavedLocation[]>(
    SAVED_LOCATIONS_KEY,
    [],
    isSavedLocationArray,
  );

  const [savedLocations, dispatch] = useReducer(
    savedLocationReducer,
    storedLocations,
    restoreLocations,
  );

  useSyncLocalStorage(savedLocations, setStoredLocations);
  const handleSaveLocation = (location: SavedLocation): void => {
    const existingLocation = savedLocations.find(
      (item) => item.latitude === location.latitude && item.longitude === location.longitude,
    );

    if (existingLocation) {
      dispatch({
        type: 'updateUnits',
        id: existingLocation.id,
        units: location.units,
      });
      return;
    }

    addSavedLocation(dispatch, location);
  };

  const handleRemoveLocation = (id: string): void => {
    dispatch({ type: 'remove', id });
  };

  return (
    <>
      <WeatherPage
        savedLocations={savedLocations}
        onSaveLocation={handleSaveLocation}
        onRemove={handleRemoveLocation}
      />
      <SavedLocations
        locations={savedLocations}
        dispatch={dispatch}
        onRemove={handleRemoveLocation}
      />
    </>
  );
}

function ErrorBoundaryTestButton() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Error Boundary test error');
  }

  return (
    <button type="button" onClick={() => setShouldThrow(true)}>
      Test Error Boundary
    </button>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <div className="app">
        <AppContent />
        <ErrorBoundaryTestButton />
      </div>
    </ErrorBoundary>
  );
}
