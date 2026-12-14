import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import type { Dispatch } from 'react';
import type { SavedLocation } from '../../../entities/saved-location/model/saved-location';
import type { SavedLocationAction } from '../../../entities/saved-location/model/saved-location-reducer';
import type { Weather } from '../../../entities/weather/model/weather';
import { SavedLocationCard } from './SavedLocationCard';
import { useSavedLocationWeather } from './use-saved-location-weather';

vi.mock('./use-saved-location-weather', () => ({
  useSavedLocationWeather: vi.fn(),
}));

const dispatch = vi.fn<Dispatch<SavedLocationAction>>();
const onRemove = vi.fn();

const weather: Weather = {
  temperature: 20,
  precipitation: 1.5,
  windSpeed: 10,
  code: 1,
  fetchedAt: 1_765_000_000,
  units: 'metric',
};

function createLocation(overrides: Partial<SavedLocation> = {}): SavedLocation {
  return {
    id: 'location-1',
    name: 'Odesa',
    latitude: 46.48,
    longitude: 30.73,
    units: 'metric',
    status: 'idle',
    ...overrides,
  };
}

function renderCard(location: SavedLocation) {
  return render(
    <ul>
      <SavedLocationCard location={location} dispatch={dispatch} onRemove={onRemove} />
    </ul>,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('SavedLocationCard - status', () => {
  it('renders the location name', () => {
    renderCard(createLocation());

    expect(screen.getByRole('heading', { name: 'Odesa' })).toBeInTheDocument();
  });

  it('shows loading status and disables refresh', () => {
    renderCard(createLocation({ status: 'loading' }));

    expect(screen.getByText('Loading weather...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Refresh' })).toBeDisabled();
  });

  it('shows an error message with alert role', () => {
    renderCard(createLocation({ status: 'error', error: 'Network error' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Network error');
  });
});

describe('SavedLocationCard - weather', () => {
  it('renders weather details for metric units', () => {
    renderCard(createLocation({ status: 'success', weather }));

    expect(screen.getByText('20°C')).toBeInTheDocument();
    expect(screen.getByText('Mainly clear')).toBeInTheDocument();
    expect(screen.getByText('1.5 mm')).toBeInTheDocument();
    expect(screen.getByText('10 km/h')).toBeInTheDocument();
  });

  it('renders weather details for imperial units', () => {
    const imperialWeather = { ...weather, units: 'imperial' as const };

    renderCard(
      createLocation({
        status: 'success',
        units: 'imperial',
        weather: imperialWeather,
      }),
    );

    expect(screen.getByText('20°F')).toBeInTheDocument();
    expect(screen.getByText('1.5 in')).toBeInTheDocument();
    expect(screen.getByText('10 mph')).toBeInTheDocument();
  });

  it('does not render weather details without weather data', () => {
    renderCard(createLocation({ status: 'success' }));

    expect(screen.queryByText('20°C')).not.toBeInTheDocument();
  });
});

describe('SavedLocationCard - actions', () => {
  it('dispatches refresh action for the current location', () => {
    renderCard(createLocation());

    fireEvent.click(screen.getByRole('button', { name: 'Refresh' }));

    expect(dispatch).toHaveBeenCalledWith({
      type: 'refresh',
      id: 'location-1',
    });
  });

  it('calls onRemove with the current location id', () => {
    renderCard(createLocation());

    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));

    expect(onRemove).toHaveBeenCalledWith('location-1');
  });

  it('starts the weather hook with the current location and dispatch', () => {
    const location = createLocation();

    renderCard(location);

    expect(useSavedLocationWeather).toHaveBeenCalledWith(location, dispatch);
  });
});
