import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocationCard } from './LocationCard';

describe('LocationCard', () => {
  it('renders location name, region and country', () => {
    render(
      <LocationCard
        location={{
          id: 123,
          name: 'Odesa',
          region: 'Odesa',
          country: 'Ukraine',
          featureCode: 'PPLA',
          featureName: 'Administrative centre',
          latitude: 46.48,
          longitude: 30.72,
        }}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Odesa' })).toBeInTheDocument();
    expect(screen.getByText('Odesa region', { selector: 'p' })).toBeInTheDocument();
    expect(screen.getByText('Ukraine')).toBeInTheDocument();
  });
});
