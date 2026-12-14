import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { GeocodingLocation } from '../../entities/location/model/types/geocoding-location.interface';
import type { DailyForecast } from '../../entities/weather/model/daily-forecast';
import { WeatherDetails } from './WeatherDetails';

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

describe('WeatherDetails heading', () => {
  it('displays the selected location name', () => {
    render(<WeatherDetails location={location} forecast={[]} isLoading={false} error={null} />);

    expect(screen.getByRole('heading', { name: 'Odesa' })).toBeInTheDocument();
  });
});

describe('WeatherDetails loading', () => {
  it('displays loading message', () => {
    render(<WeatherDetails location={location} forecast={forecast} isLoading error={null} />);

    expect(screen.getByText('Loading forecast...')).toBeInTheDocument();
    expect(screen.queryByTestId('forecast-card')).not.toBeInTheDocument();
  });
});

describe('WeatherDetails error', () => {
  it('displays an error message', () => {
    render(
      <WeatherDetails
        location={location}
        forecast={forecast}
        isLoading={false}
        error="Forecast request failed"
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Forecast request failed');
    expect(screen.queryByTestId('forecast-card')).not.toBeInTheDocument();
  });
});

describe('WeatherDetails forecast', () => {
  it('renders a card for each forecast day', () => {
    render(
      <WeatherDetails location={location} forecast={forecast} isLoading={false} error={null} />,
    );

    expect(screen.getAllByTestId('forecast-card')).toHaveLength(2);
    expect(screen.getByText('2026-12-14')).toBeInTheDocument();
    expect(screen.getByText('2026-12-15')).toBeInTheDocument();
  });

  it('renders an empty list when there are no forecast days', () => {
    render(<WeatherDetails location={location} forecast={[]} isLoading={false} error={null} />);

    expect(screen.getByRole('list')).toBeEmptyDOMElement();
  });
});
