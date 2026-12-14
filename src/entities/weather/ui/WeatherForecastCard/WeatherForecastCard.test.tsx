import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { UnitsContext } from '../../../../pages/WeatherPage/model/units-context/UnitsContext';
import type { DailyForecast } from '../../model/daily-forecast';
import { getWeatherDescription } from '../../lib/get-weather-description';
import { getWeatherIcon } from '../../lib/get-weather-icon';
import { WeatherForecastCard } from './WeatherForecastCard';

const day: DailyForecast = {
  date: '2026-12-14',
  weatherCode: 3,
  temperatureMax: 8.5,
  temperatureMin: 2.1,
  precipitationSum: 0.2,
  windSpeedMax: 15.3,
  units: 'metric',
};

function renderCard(units: 'metric' | 'imperial') {
  return render(
    <UnitsContext.Provider value={{ units, setUnits: vi.fn() }}>
      <WeatherForecastCard day={day} />
    </UnitsContext.Provider>,
  );
}

describe('WeatherForecastCard metric units', () => {
  it('displays the date and weather condition', () => {
    renderCard('metric');

    expect(screen.getByText('2026-12-14')).toBeInTheDocument();
    expect(screen.getByText(getWeatherDescription(3))).toBeInTheDocument();
    expect(screen.getByText(getWeatherIcon(3))).toHaveAttribute('aria-hidden', 'true');
  });

  it('displays weather metrics with metric units', () => {
    renderCard('metric');

    expect(screen.getByText(/2\.1 °C\s*\/\s*8\.5 °C/u)).toBeInTheDocument();
    expect(screen.getByText('0.2 mm')).toBeInTheDocument();
    expect(screen.getByText('15.3 km/h')).toBeInTheDocument();
  });
});

describe('WeatherForecastCard imperial units', () => {
  it('converts weather metrics and displays imperial units', () => {
    renderCard('imperial');

    expect(screen.getByText(/35\.8 °F\s*\/\s*47\.3 °F/u)).toBeInTheDocument();
    expect(screen.getByText('0.0 in')).toBeInTheDocument();
    expect(screen.getByText('9.5 mph')).toBeInTheDocument();
  });
});
