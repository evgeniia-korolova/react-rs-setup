import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WeatherCard } from './WeatherCard';
import type { Weather } from '../../model/weather';
import type { LocationWeather } from '../../../location/model/location-weather';
import type { GeocodingLocation } from '../../../location/model/types/geocoding-location.interface';
import type { Units } from '../../model/units';
import { UnitsContext } from '../../../../pages/WeatherPage/model/units-context/UnitsContext';

const location: GeocodingLocation = {
  id: 123,
  name: 'Odesa',
  region: 'Odesa',
  country: 'Ukraine',
  featureCode: 'PPLA',
  featureName: 'Administrative centre',
  latitude: 46.48,
  longitude: 30.72,
};

const weather: Weather = {
  temperature: 12.5,
  precipitation: 0.2,
  windSpeed: 15.3,
  code: 3,
  fetchedAt: 1_765_000_000_000,
  units: 'metric',
};

function createResult(
  status: LocationWeather['status'],
  weatherData: Weather | null = null,
): LocationWeather {
  return { location, weather: weatherData, status };
}

function renderWeatherCard(result: LocationWeather, units: Units = 'metric') {
  return render(
    <UnitsContext.Provider value={{ units, setUnits: () => {} }}>
      <WeatherCard result={result} />
    </UnitsContext.Provider>,
  );
}

describe('WeatherCard loading state', () => {
  it('renders loading indicator and accessible status', () => {
    renderWeatherCard(createResult('loading'));

    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Loading weather...')).toBeInTheDocument();
  });
});

describe('WeatherCard error state', () => {
  it('renders error message', () => {
    renderWeatherCard(createResult('error'));

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('😕 Weather data is unavailable')).toBeInTheDocument();
    expect(screen.getByText('Please try later')).toBeInTheDocument();
  });
});

describe('WeatherCard metric units', () => {
  it('renders weather values and description', () => {
    renderWeatherCard(createResult('success', weather));

    expect(screen.getByText('12.5 °C')).toBeInTheDocument();
    expect(screen.getByText('0.2 mm')).toBeInTheDocument();
    expect(screen.getByText('15.3 km/h')).toBeInTheDocument();
    expect(screen.getByText('Overcast')).toBeInTheDocument();
  });
});

describe('WeatherCard imperial units', () => {
  it('renders values with imperial unit labels', () => {
    const imperialWeather: Weather = {
      ...weather,
      temperature: 54.5,
      precipitation: 0.1,
      windSpeed: 9.5,
      units: 'imperial',
    };

    renderWeatherCard(createResult('success', imperialWeather), 'imperial');

    expect(screen.getByText('54.5 °F')).toBeInTheDocument();
    expect(screen.getByText('0.1 in')).toBeInTheDocument();
    expect(screen.getByText('9.5 mph')).toBeInTheDocument();
  });
});

describe('WeatherCard without weather data', () => {
  it('renders nothing when status is success but weather is null', () => {
    const { container } = renderWeatherCard(createResult('success'));

    expect(container.firstChild).toBeNull();
  });
});
