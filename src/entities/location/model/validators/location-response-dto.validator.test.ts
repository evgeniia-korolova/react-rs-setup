import { describe, expect, it } from 'vitest';

import { isLocationResponseDto } from './location-response-dto.validator';
import type { LocationDto } from '../types/location-dto';
import type { LocationResponseDto } from '../types/location-response-dto';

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

const validResponse = {
  generationtime_ms: 0.19145012,
  results: [validLocation],
} satisfies LocationResponseDto;

describe('isLocationResponseDto', () => {
  it('returns true for a valid response', () => {
    expect(isLocationResponseDto(validResponse)).toBe(true);
  });

  it('returns true when results is empty', () => {
    const emptyResponse = {
      ...validResponse,
      results: [],
    };

    expect(isLocationResponseDto(emptyResponse)).toBe(true);
  });

  it('returns false when generationtime_ms is not a number', () => {
    const invalidResponse = {
      ...validResponse,
      generationtime_ms: '0.191',
    };

    expect(isLocationResponseDto(invalidResponse)).toBe(false);
  });

  it('returns false when generationtime_ms is NaN', () => {
    const invalidResponse = {
      ...validResponse,
      generationtime_ms: NaN,
    };

    expect(isLocationResponseDto(invalidResponse)).toBe(false);
  });
});

describe('isLocationResponseDto', () => {
  it('returns false when results is not an array', () => {
    const invalidResponse = {
      ...validResponse,
      results: {},
    };

    expect(isLocationResponseDto(invalidResponse)).toBe(false);
  });

  it('returns false when results contains an invalid location', () => {
    const invalidResponse = {
      ...validResponse,
      results: [
        validLocation,
        {
          ...validLocation,
          id: '698740',
        },
      ],
    };

    expect(isLocationResponseDto(invalidResponse)).toBe(false);
  });

  it('returns false when value is null', () => {
    expect(isLocationResponseDto(null)).toBe(false);
  });
});
