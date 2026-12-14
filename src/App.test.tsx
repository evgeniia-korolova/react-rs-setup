import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SavedLocation } from './entities/saved-location/model/saved-location';
import type { SavedLocationAction } from './entities/saved-location/model/saved-location-reducer';

interface WeatherPageMockProps {
  onSaveLocation: (location: SavedLocation) => void;
  onRemove: (id: string) => void;
}

interface SavedLocationsMockProps {
  locations: SavedLocation[];
  dispatch: React.Dispatch<SavedLocationAction>;
  onRemove: (id: string) => void;
}

vi.mock('./pages/WeatherPage/WeatherPage', () => ({
  WeatherPage: ({ onSaveLocation, onRemove }: WeatherPageMockProps) => {
    const location: SavedLocation = {
      id: 'location-1',
      name: 'Odesa',
      latitude: 46.48,
      longitude: 30.73,
      units: 'metric',
      status: 'idle',
    };

    return (
      <>
        <h1>Weather Dashboard</h1>
        <button onClick={() => onSaveLocation(location)}>Add location</button>
        <button onClick={() => onSaveLocation({ ...location, units: 'imperial' })}>
          Update units
        </button>
        <button onClick={() => onRemove(location.id)}>Remove location</button>
      </>
    );
  },
}));

vi.mock('./widgets/saved-locations/SavedLocations', () => ({
  SavedLocations: ({ locations, onRemove }: SavedLocationsMockProps) => (
    <ul>
      {locations.map((location) => (
        <li key={location.id}>
          {location.name}: {location.status}: {location.units}
          <button onClick={() => onRemove(location.id)}>Remove {location.name}</button>
        </li>
      ))}
    </ul>
  ),
}));

import { App } from './App';

function createLocation(): SavedLocation {
  return {
    id: 'location-1',
    name: 'Odesa',
    latitude: 46.48,
    longitude: 30.73,
    units: 'metric',
    status: 'idle',
  };
}

beforeEach(() => {
  localStorage.clear();
});

describe('App - rendering', () => {
  it('renders the Weather Dashboard heading', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });
});

describe('App - restoring locations', () => {
  it('restores saved locations and resets loading status to idle', () => {
    const location: SavedLocation = {
      id: 'location-1',
      name: 'Odesa',
      latitude: 46.48,
      longitude: 30.73,
      units: 'metric',
      status: 'loading',
    };

    localStorage.setItem('saved-locations', JSON.stringify([location]));

    render(<App />);

    expect(screen.getByText(/Odesa: idle: metric/u)).toBeInTheDocument();
  });
});

describe('App - adding locations', () => {
  it('adds a new saved location', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Add location' }));

    expect(screen.getByText(/Odesa: loading: metric/u)).toBeInTheDocument();
  });
});

describe('App - updating locations', () => {
  it('updates units without adding a duplicate location', async () => {
    const user = userEvent.setup();

    localStorage.setItem('saved-locations', JSON.stringify([createLocation()]));

    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Update units' }));

    expect(screen.getByText(/Odesa: loading: imperial/u)).toBeInTheDocument();
    expect(screen.getAllByText(/Odesa:/u)).toHaveLength(1);
  });
});

describe('App - removing locations', () => {
  it('removes a saved location', async () => {
    const user = userEvent.setup();

    localStorage.setItem('saved-locations', JSON.stringify([createLocation()]));

    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Remove location' }));

    expect(screen.queryByText(/Odesa:/u)).not.toBeInTheDocument();
  });
});

describe('App - Error Boundary', () => {
  it('catches an error triggered by the test button', async () => {
    const user = userEvent.setup();
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Test Error Boundary' }));

    expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument();
    expect(consoleError).toHaveBeenCalledWith(
      'ErrorBoundary caught an error:',
      expect.any(Error),
      expect.any(Object),
    );

    consoleError.mockRestore();
  });
});
