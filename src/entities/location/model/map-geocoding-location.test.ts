import { describe, expect, it } from 'vitest';
import { mapGeocodingLocation } from './map-geocoding-location';
import type { LocationDto } from './types/location-dto';

const dto: LocationDto = {
  id: 123,
  name: 'Odesa',
  latitude: 46.48,
  longitude: 30.72,
  country: 'Ukraine',
  country_code: 'UA',
  feature_code: 'PPLA',
  timezone: 'Europe/Kyiv',
  admin1: 'Odesa Oblast',
};

describe('mapGeocodingLocation', () => {
  it('maps DTO fields to GeocodingLocation', () => {
    expect(mapGeocodingLocation(dto)).toEqual({
      id: 123,
      name: 'Odesa',
      latitude: 46.48,
      longitude: 30.72,
      country: 'Ukraine',
      region: 'Odesa Oblast',
      featureCode: 'PPLA',
      featureName: 'Administrative centre',
    });
  });

  it('uses a fallback when admin1 is missing', () => {
    const { admin1: _admin1, ...dtoWithoutRegion } = dto;

    expect(mapGeocodingLocation(dtoWithoutRegion)).toMatchObject({
      region: '—',
    });
  });

  it('returns Other for an unknown feature code', () => {
    const unknownFeatureDto: LocationDto = {
      ...dto,
      feature_code: 'XXXX',
    };

    expect(mapGeocodingLocation(unknownFeatureDto).featureName).toBe('Other');
  });

  it('does not mutate the original DTO', () => {
    const originalDto = structuredClone(dto);

    mapGeocodingLocation(dto);

    expect(dto).toEqual(originalDto);
  });
});
