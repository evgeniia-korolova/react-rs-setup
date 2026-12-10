import type { LocationDto } from './location-dto';

export interface LocationResponseDto {
  results: LocationDto[];
  generationtime_ms: number;
}
