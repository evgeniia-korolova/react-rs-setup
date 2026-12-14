import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import type { Dispatch } from 'react';
import type { SavedLocation } from '../../entities/saved-location/model/saved-location';
import type { SavedLocationAction } from '../../entities/saved-location/model/saved-location-reducer';
import { SavedLocations } from './SavedLocations';
import { SavedLocationCard } from './SavedLocationCard/SavedLocationCard';

vi.mock('./SavedLocationCard/SavedLocationCard', () => ({
  SavedLocationCard: vi.fn(({ location }) => <li>{location.name}</li>),
}));

const dispatch = vi.fn<Dispatch<SavedLocationAction>>();
const onRemove = vi.fn();

function createLocation(id: string, name: string): SavedLocation {
  return {
    id,
    name,
    latitude: 46.48,
    longitude: 30.73,
    units: 'metric',
    status: 'idle',
  };
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('SavedLocations - empty state', () => {
  it('renders the section heading', () => {
    render(<SavedLocations locations={[]} dispatch={dispatch} onRemove={onRemove} />);

    expect(screen.getByRole('heading', { name: 'Saved locations' })).toBeInTheDocument();
  });

  it('shows an empty state when there are no locations', () => {
    render(<SavedLocations locations={[]} dispatch={dispatch} onRemove={onRemove} />);

    expect(screen.getByText('No saved locations yet.')).toBeInTheDocument();
  });

  it('does not show the empty state when locations exist', () => {
    render(
      <SavedLocations
        locations={[createLocation('1', 'Odesa')]}
        dispatch={dispatch}
        onRemove={onRemove}
      />,
    );

    expect(screen.queryByText('No saved locations yet.')).not.toBeInTheDocument();
  });
});

describe('SavedLocations - list', () => {
  it('renders every saved location', () => {
    const locations = [createLocation('1', 'Odesa'), createLocation('2', 'Kyiv')];

    render(<SavedLocations locations={locations} dispatch={dispatch} onRemove={onRemove} />);

    expect(screen.getByText('Odesa')).toBeInTheDocument();
    expect(screen.getByText('Kyiv')).toBeInTheDocument();
  });

  it('passes location, dispatch and onRemove to every card', () => {
    const locations = [createLocation('1', 'Odesa'), createLocation('2', 'Kyiv')];

    render(<SavedLocations locations={locations} dispatch={dispatch} onRemove={onRemove} />);

    const calls = vi.mocked(SavedLocationCard).mock.calls;

    expect(calls).toHaveLength(2);
    expect(calls[0][0]).toEqual({
      location: locations[0],
      dispatch,
      onRemove,
    });
    expect(calls[1][0]).toEqual({
      location: locations[1],
      dispatch,
      onRemove,
    });
  });
});
