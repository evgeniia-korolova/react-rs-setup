import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocationWeatherCard } from './LocationWeatherCard';
import { UnitsContext } from '../../../pages/WeatherPage/model/units-context/UnitsContext';

describe('LocationWeatherCard', () => {
  it('renders location and weather information', () => {
    render(
      <UnitsContext.Provider value={{ units: 'metric', setUnits: () => {} }}>
        <LocationWeatherCard
          result={{
            location: {
              id: 123,
              name: 'Odesa',
              region: 'Odesa',
              country: 'Ukraine',
              featureCode: 'PPLA',
              featureName: 'Administrative centre',
              latitude: 46.48,
              longitude: 30.72,
            },
            weather: {
              temperature: 12.5,
              precipitation: 0.2,
              windSpeed: 15.3,
              code: 3,
              fetchedAt: 1_765_000_000_000,
              units: 'metric',
            },
            status: 'success',
          }}
        />
      </UnitsContext.Provider>,
    );

    expect(screen.getByRole('article')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Odesa' })).toBeInTheDocument();
    expect(screen.getByText(/12.5 °C/u)).toBeInTheDocument();
  });
});
