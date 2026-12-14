import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { GeocodingLocation } from '../../entities/location/model/types/geocoding-location.interface';
import type { DailyForecast } from '../../entities/weather/model/daily-forecast';
import { WeatherDetails } from './WeatherDetails';
import type { SavedLocation } from '../../entities/saved-location/model/saved-location';
import type { Units } from '../../entities/weather/model/units';

vi.mock('../../entities/weather/ui/WeatherForecastCard/WeatherForecastCard', () => ({
  WeatherForecastCard: ({ day }: { day: DailyForecast }) => (
    <li data-testid="forecast-card">{day.date}</li>
  ),
}));

const location: GeocodingLocation = {
  id: 1,
  name: 'Odesa',
  country: 'Ukraine',
  region: 'Odesa Oblast',
  featureCode: 'PPLA',
  featureName: 'seat of a first-order administrative division',
  latitude: 46.48,
  longitude: 30.73,
};

const forecast: DailyForecast[] = [
  {
    date: '2026-12-14',
    weatherCode: 3,
    temperatureMax: 8.5,
    temperatureMin: 2.1,
    precipitationSum: 0.2,
    windSpeedMax: 15.3,
    units: 'metric',
  },
  {
    date: '2026-12-15',
    weatherCode: 61,
    temperatureMax: 7.2,
    temperatureMin: 1.5,
    precipitationSum: 1.4,
    windSpeedMax: 18.6,
    units: 'metric',
  },
];

const defaultProps = {
  location,
  forecast,
  isLoading: false,
  error: null,
  savedLocations: [],
  onSaveLocation: vi.fn(),
  onRemove: vi.fn(),
  currentUnits: 'metric' as const,
};

function createSavedLocation(overrides: Partial<SavedLocation> = {}): SavedLocation {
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

describe('WeatherDetails heading', () => {
  it('displays the selected location name', () => {
    render(<WeatherDetails {...defaultProps} forecast={[]} />);

    expect(screen.getByRole('heading', { name: 'Odesa' })).toBeInTheDocument();
  });
});

describe('WeatherDetails loading', () => {
  it('displays loading message', () => {
    render(<WeatherDetails {...defaultProps} isLoading />);

    expect(screen.getByText('Loading forecast...')).toBeInTheDocument();
    expect(screen.queryByTestId('forecast-card')).not.toBeInTheDocument();
  });
});

describe('WeatherDetails error', () => {
  it('displays an error message', () => {
    render(<WeatherDetails {...defaultProps} error="Forecast request failed" />);

    expect(screen.getByRole('alert')).toHaveTextContent('Forecast request failed');
    expect(screen.queryByTestId('forecast-card')).not.toBeInTheDocument();
  });
});

describe('WeatherDetails forecast', () => {
  it('renders a card for each forecast day', () => {
    render(<WeatherDetails {...defaultProps} />);

    expect(screen.getAllByTestId('forecast-card')).toHaveLength(2);
    expect(screen.getByText('2026-12-14')).toBeInTheDocument();
    expect(screen.getByText('2026-12-15')).toBeInTheDocument();
  });

  it('renders an empty list when there are no forecast days', () => {
    render(<WeatherDetails {...defaultProps} forecast={[]} />);

    expect(screen.getByRole('list')).toBeEmptyDOMElement();
  });
});

describe('WeatherDetails save new location', () => {
  it('saves a new location with current units', () => {
    const onSaveLocation = vi.fn();

    render(<WeatherDetails {...defaultProps} onSaveLocation={onSaveLocation} />);

    fireEvent.click(screen.getByRole('button', { name: 'Save location' }));

    expect(onSaveLocation).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Odesa',
        latitude: location.latitude,
        longitude: location.longitude,
        units: 'metric',
        status: 'idle',
      }),
    );
  });
});

describe('WeatherDetails update saved location', () => {
  it('saves changed units while preserving existing location data', () => {
    const onSaveLocation = vi.fn();
    const savedLocation = createSavedLocation({
      units: 'metric',
      status: 'success',
      error: 'Previous error',
    });

    render(
      <WeatherDetails
        {...defaultProps}
        savedLocations={[savedLocation]}
        currentUnits={'imperial' as Units}
        onSaveLocation={onSaveLocation}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Save changes' }));

    expect(onSaveLocation).toHaveBeenCalledWith(
      expect.objectContaining({
        id: savedLocation.id,
        units: 'imperial',
        weather: savedLocation.weather,
        status: 'success',
        error: 'Previous error',
      }),
    );
  });

  it('does not show save buttons when the saved location has unchanged units', () => {
    render(<WeatherDetails {...defaultProps} savedLocations={[createSavedLocation()]} />);

    expect(screen.queryByRole('button', { name: 'Save location' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Save changes' })).not.toBeInTheDocument();
  });
});

describe('WeatherDetails remove location', () => {
  it('removes the saved location by id', () => {
    const onRemove = vi.fn();
    const savedLocation = createSavedLocation();

    render(
      <WeatherDetails {...defaultProps} savedLocations={[savedLocation]} onRemove={onRemove} />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));

    expect(onRemove).toHaveBeenCalledWith(savedLocation.id);
  });

  it('does not show the remove button when the location is not saved', () => {
    render(<WeatherDetails {...defaultProps} />);

    expect(screen.queryByRole('button', { name: 'Remove' })).not.toBeInTheDocument();
  });
});
