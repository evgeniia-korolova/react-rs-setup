import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocationSearchResults } from './LocationSearchResults';
import type { LocationWeather } from '../../../../entities/location/model/location-weather';
import type { GeocodingLocation } from '../../../../entities/location/model/types/geocoding-location.interface';
import { UnitsContext } from '../../../../pages/WeatherPage/model/units-context/UnitsContext';

const createResult = (id: number, name: string): LocationWeather => ({
  location: {
    id,
    name,
    region: name,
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
});

function renderLocationSearchResults(
  results: LocationWeather[],
  onSelect: (location: GeocodingLocation) => void = () => {},
  selectedLocationId: number | null = null,
) {
  return render(
    <UnitsContext.Provider value={{ units: 'metric', setUnits: () => {} }}>
      <LocationSearchResults
        results={results}
        onSelect={onSelect}
        selectedLocationId={selectedLocationId}
      />
    </UnitsContext.Provider>,
  );
}

describe('empty results', () => {
  it('renders nothing when results are empty', () => {
    const { container } = render(
      <LocationSearchResults results={[]} onSelect={() => {}} selectedLocationId={null} />,
    );

    expect(container.firstChild).toBeNull();
  });
});

describe('non-empty results', () => {
  it('renders a list of location weather cards', () => {
    renderLocationSearchResults([createResult(1, 'Odesa'), createResult(2, 'Kyiv')]);

    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('heading', { name: 'Odesa' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Kyiv' })).toBeInTheDocument();
  });
});

describe('calls onSelect with the selected location when See details is clicked', () => {
  it('calls onSelect with the selected location when See details is clicked', () => {
    const result = createResult(1, 'Odesa');
    const onSelect = vi.fn();

    renderLocationSearchResults([result], onSelect);

    fireEvent.click(screen.getByRole('button', { name: 'See details' }));

    expect(onSelect).toHaveBeenCalledWith(result.location);
  });
});

describe('selected location', () => {
  it('displays Selected for the selected location', () => {
    renderLocationSearchResults([createResult(1, 'Odesa'), createResult(2, 'Kyiv')], () => {}, 1);

    expect(screen.getByRole('button', { name: 'Selected' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    expect(screen.getByRole('button', { name: 'See details' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });
});
