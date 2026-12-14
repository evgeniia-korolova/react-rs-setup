import type { LocationDto } from '../types/location-dto';
import { isRecord } from './is-record.validator';

export function isLocationDto(value: unknown): value is LocationDto {
  if (!isRecord(value)) {
    return false;
  }

  if (
    typeof value.id !== 'number' ||
    !Number.isFinite(value.id) ||
    typeof value.name !== 'string' ||
    typeof value.latitude !== 'number' ||
    !Number.isFinite(value.latitude) ||
    value.latitude < -90 ||
    value.latitude > 90 ||
    typeof value.longitude !== 'number' ||
    !Number.isFinite(value.longitude) ||
    value.longitude < -180 ||
    value.longitude > 180 ||
    typeof value.country !== 'string' ||
    typeof value.country_code !== 'string' ||
    typeof value.feature_code !== 'string' ||
    typeof value.timezone !== 'string'
  ) {
    return false;
  }

  if (
    (value.admin1 !== undefined && typeof value.admin1 !== 'string') ||
    (value.admin2 !== undefined && typeof value.admin2 !== 'string')
  ) {
    return false;
  }

  return true;
}
