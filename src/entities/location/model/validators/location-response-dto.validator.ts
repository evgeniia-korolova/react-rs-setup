import type { LocationResponseDto } from '../types/location-response-dto';
import { isRecord } from './is-record.validator';
import { isLocationDto } from './location-dto.validator';

export function isLocationResponseDto(value: unknown): value is LocationResponseDto {
  if (!isRecord(value)) {
    return false;
  }

  if (typeof value.generationtime_ms !== 'number' || !Number.isFinite(value.generationtime_ms)) {
    return false;
  }

  if (!Array.isArray(value.results)) {
    return false;
  }

  if (!value.results.every((item) => isLocationDto(item))) {
    return false;
  }

  return true;
}
