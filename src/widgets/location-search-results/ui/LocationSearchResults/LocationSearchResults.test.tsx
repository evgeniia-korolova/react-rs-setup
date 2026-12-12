import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocationSearchResults } from './LocationSearchResults';
import type { LocationWeather } from '../../../../entities/location/model/location-weather';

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

describe('LocationSearchResults', () => {
  describe('empty results', () => {
    it('renders nothing when results are empty', () => {
      const { container } = render(<LocationSearchResults results={[]} />);

      expect(container.firstChild).toBeNull();
    });
  });

  describe('non-empty results', () => {
    it('renders a list of location weather cards', () => {
      render(
        <LocationSearchResults results={[createResult(1, 'Odesa'), createResult(2, 'Kyiv')]} />,
      );

      expect(screen.getByRole('list')).toBeInTheDocument();
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
      expect(screen.getByRole('heading', { name: 'Odesa' })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Kyiv' })).toBeInTheDocument();
    });
  });
});
