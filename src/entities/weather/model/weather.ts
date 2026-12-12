import type { Units } from './units';

export interface Weather {
  temperature: number;
  precipitation: number;
  windSpeed: number;
  code: number;
  fetchedAt: number;
  units: Units;
}
