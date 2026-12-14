import type { Units } from '../model/units';

export function convertTemperature(value: number, sourceUnits: Units, displayUnits: Units): number {
  if (sourceUnits === displayUnits) {
    return value;
  }

  if (sourceUnits === 'metric') {
    return (value * 9) / 5 + 32;
  }

  return ((value - 32) * 5) / 9;
}

export function convertPrecipitation(
  value: number,
  sourceUnits: Units,
  displayUnits: Units,
): number {
  if (sourceUnits === displayUnits) {
    return value;
  }

  return sourceUnits === 'metric' ? value / 25.4 : value * 25.4;
}

export function convertWindSpeed(value: number, sourceUnits: Units, displayUnits: Units): number {
  if (sourceUnits === displayUnits) {
    return value;
  }

  return sourceUnits === 'metric' ? value / 1.609344 : value * 1.609344;
}
