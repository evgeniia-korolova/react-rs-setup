import { describe, expect, it } from 'vitest';
import type { SavedLocation } from './saved-location';
import { savedLocationReducer } from './saved-location-reducer';
import type { Weather } from '../../weather/model/weather';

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

function createWeather(): Weather {
  return {
    temperature: 20,
    precipitation: 0,
    windSpeed: 5,
    code: 1,
    fetchedAt: 1_765_000_000,
    units: 'metric',
  };
}

describe('savedLocationReducer - add and remove', () => {
  it('adds a new location without mutating the state', () => {
    const state: SavedLocation[] = [];
    const location = createLocation();

    const result = savedLocationReducer(state, { type: 'add', location });

    expect(result).toEqual([location]);
    expect(result).not.toBe(state);
    expect(state).toEqual([]);
  });

  it('does not add a location with duplicate coordinates', () => {
    const location = createLocation();
    const state = [location];

    const result = savedLocationReducer(state, {
      type: 'add',
      location: createLocation({ id: 'location-2' }),
    });

    expect(result).toBe(state);
  });

  it('removes a location by id', () => {
    const state = [createLocation(), createLocation({ id: 'location-2' })];

    const result = savedLocationReducer(state, {
      type: 'remove',
      id: 'location-1',
    });

    expect(result).toEqual([state[1]]);
    expect(state).toHaveLength(2);
  });
});

describe('savedLocationReducer - units', () => {
  it('updates units without mutating the original location', () => {
    const location = createLocation();
    const state = [location];

    const result = savedLocationReducer(state, {
      type: 'updateUnits',
      id: location.id,
      units: 'imperial',
    });

    expect(result[0].units).toBe('imperial');
    expect(result[0]).not.toBe(location);
    expect(location.units).toBe('metric');
  });
});

describe('savedLocationReducer - refresh success', () => {
  it('sets loading status and clears the previous error', () => {
    const state = [createLocation({ status: 'error', error: 'Network error' })];

    const result = savedLocationReducer(state, {
      type: 'refresh',
      id: 'location-1',
    });

    expect(result[0]).toMatchObject({ status: 'loading', error: undefined });
  });

  it('stores weather and sets success status after refresh', () => {
    const weather = createWeather();
    const state = [createLocation({ status: 'loading', error: 'Old error' })];

    const result = savedLocationReducer(state, {
      type: 'refreshSuccess',
      id: 'location-1',
      weather,
    });

    expect(result[0]).toMatchObject({
      weather,
      status: 'success',
      error: undefined,
    });
  });
});

describe('savedLocationReducer - refresh error', () => {
  it('stores the error and sets error status after failed refresh', () => {
    const state = [createLocation({ status: 'loading' })];

    const result = savedLocationReducer(state, {
      type: 'refreshError',
      id: 'location-1',
      error: 'Network error',
    });

    expect(result[0]).toMatchObject({
      status: 'error',
      error: 'Network error',
    });
  });

  it('keeps the state unchanged when the target location does not exist', () => {
    const state = [createLocation()];

    const result = savedLocationReducer(state, {
      type: 'refresh',
      id: 'missing-location',
    });

    expect(result).toEqual(state);
  });
});

describe('savedLocationReducer - unknown action', () => {
  it('returns the original state for an unknown action', () => {
    const state = [createLocation()];

    // @ts-expect-error Testing the reducer fallback for an unknown action.
    const result = savedLocationReducer(state, { type: 'unknown' });

    expect(result).toBe(state);
  });
});
