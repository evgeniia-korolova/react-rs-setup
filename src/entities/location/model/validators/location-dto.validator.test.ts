import { describe, expect, it } from 'vitest';

import { isLocationDto } from './location-dto.validator';
import type { LocationDto } from '../types/location-dto';

const validLocation = {
  id: 698740,
  name: 'Odesa',
  latitude: 46.48572,
  longitude: 30.74383,
  country: 'Ukraine',
  country_code: 'UA',
  feature_code: 'PPLA',
  timezone: 'Europe/Kyiv',
  admin1: 'Odesa',
  admin2: 'Odeskyi Raion',
} satisfies LocationDto;

describe('isLocationDto', () => {
  it('returns true for a valid location', () => {
    expect(isLocationDto(validLocation)).toBe(true);
  });

  it('returns false when id is not a number', () => {
    const invalidLocation = {
      ...validLocation,
      id: '698740',
    };

    expect(isLocationDto(invalidLocation)).toBe(false);
  });

  it('returns false when id is NaN', () => {
    const invalidLocation = {
      ...validLocation,
      id: NaN,
    };

    expect(isLocationDto(invalidLocation)).toBe(false);
  });

  it('returns true when optional fields are missing', () => {
    const locationWithoutAdmin = {
      id: 698740,
      name: 'Odesa',
      latitude: 46.48572,
      longitude: 30.74383,
      country: 'Ukraine',
      country_code: 'UA',
      feature_code: 'PPLA',
      timezone: 'Europe/Kyiv',
    } satisfies LocationDto;

    expect(isLocationDto(locationWithoutAdmin)).toBe(true);
  });
});

describe('isLocationDto', () => {
  it('returns false when optional field has an invalid type', () => {
    const invalidLocation = {
      ...validLocation,
      admin1: null,
    };

    expect(isLocationDto(invalidLocation)).toBe(false);
  });

  it('returns false when value is null', () => {
    expect(isLocationDto(null)).toBe(false);
  });

  it('returns false when value is an array', () => {
    expect(isLocationDto([])).toBe(false);
  });
});

describe('validates geographic coordinate ranges', () => {
  it('rejects latitude above 90', () => {
    expect(isLocationDto({ ...validLocation, latitude: 91 })).toBe(false);
  });

  it('rejects latitude below -90', () => {
    expect(isLocationDto({ ...validLocation, latitude: -91 })).toBe(false);
  });

  it('rejects longitude above 180', () => {
    expect(isLocationDto({ ...validLocation, longitude: 181 })).toBe(false);
  });

  it('rejects longitude below -180', () => {
    expect(isLocationDto({ ...validLocation, longitude: -181 })).toBe(false);
  });
});
