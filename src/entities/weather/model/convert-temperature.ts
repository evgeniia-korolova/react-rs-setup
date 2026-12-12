import type { Units } from './units';

export function convertTemperature(value: number, units: Units): number {
  if (units === 'metric') {
    return value;
  }

  return (value * 9) / 5 + 32;
}
