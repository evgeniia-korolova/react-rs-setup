import { describe, expect, it } from 'vitest';
import type { SavedLocation } from './saved-location';
import type { Weather } from '../../weather/model/weather';
import { isSavedLocationArray } from './is-saved-location-array';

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

function createWeather(overrides: Partial<Weather> = {}): Weather {
  return {
    temperature: 20,
    precipitation: 0,
    windSpeed: 5,
    code: 1,
    fetchedAt: 1_765_000_000,
    units: 'metric',
    ...overrides,
  };
}

describe('isSavedLocationArray - valid data', () => {
  it('accepts an empty array', () => {
    expect(isSavedLocationArray([])).toBe(true);
  });

  it('accepts an array with a valid location', () => {
    expect(isSavedLocationArray([createLocation()])).toBe(true);
  });

  it('accepts multiple valid locations', () => {
    const locations = [
      createLocation(),
      createLocation({
        id: 'location-2',
        name: 'Kyiv',
        units: 'imperial',
        status: 'success',
      }),
    ];

    expect(isSavedLocationArray(locations)).toBe(true);
  });

  it.each(['idle', 'loading', 'success', 'error'] as const)('accepts status "%s"', (status) => {
    expect(isSavedLocationArray([createLocation({ status })])).toBe(true);
  });

  it('accepts a location with valid weather', () => {
    expect(isSavedLocationArray([createLocation({ weather: createWeather() })])).toBe(true);
  });

  it('accepts a location with undefined optional fields', () => {
    expect(isSavedLocationArray([createLocation({ weather: undefined, error: undefined })])).toBe(
      true,
    );
  });

  it('accepts a location with an error message', () => {
    expect(isSavedLocationArray([createLocation({ error: 'Network error' })])).toBe(true);
  });
});

describe('isSavedLocationArray - invalid data', () => {
  it.each([null, undefined, 42, 'locations', {}, true])(
    'rejects a non-array value: %s',
    (value) => {
      expect(isSavedLocationArray(value)).toBe(false);
    },
  );

  it('rejects an array containing an invalid item', () => {
    expect(isSavedLocationArray([createLocation(), null])).toBe(false);
  });

  it.each([
    { id: 123 },
    { name: 123 },
    { latitude: '46.48' },
    { longitude: '30.73' },
    { units: 'kelvin' },
    { status: 'pending' },
  ])('rejects an invalid location field: %o', (override) => {
    const location = { ...createLocation(), ...override };

    expect(isSavedLocationArray([location])).toBe(false);
  });

  it('rejects a location with a non-string error', () => {
    const location = { ...createLocation(), error: 123 };

    expect(isSavedLocationArray([location])).toBe(false);
  });
});

describe('isSavedLocationArray - weather validation', () => {
  it.each([null, 42, 'weather', true])('rejects invalid weather value: %s', (weather) => {
    const location = { ...createLocation(), weather };

    expect(isSavedLocationArray([location])).toBe(false);
  });

  it.each([
    { temperature: '20' },
    { precipitation: '0' },
    { windSpeed: '5' },
    { code: '1' },
    { fetchedAt: '1765000000' },
    { units: 'kelvin' },
  ])('rejects invalid weather field: %o', (override) => {
    const weather = { ...createWeather(), ...override };

    expect(isSavedLocationArray([createLocation({ weather: weather as Weather })])).toBe(false);
  });
});
