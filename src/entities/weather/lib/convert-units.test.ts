import { describe, expect, it } from 'vitest';

import { convertTemperature, convertPrecipitation, convertWindSpeed } from './convert-units';

describe('convertTemperature', () => {
  it('returns the original value when units are the same', () => {
    expect(convertTemperature(20, 'metric', 'metric')).toBe(20);
    expect(convertTemperature(68, 'imperial', 'imperial')).toBe(68);
  });

  it('converts Celsius to Fahrenheit', () => {
    expect(convertTemperature(20, 'metric', 'imperial')).toBe(68);
  });

  it('converts Fahrenheit to Celsius', () => {
    expect(convertTemperature(68, 'imperial', 'metric')).toBe(20);
  });
});

describe('convertPrecipitation', () => {
  it('returns the original value when units are the same', () => {
    expect(convertPrecipitation(25.4, 'metric', 'metric')).toBe(25.4);
    expect(convertPrecipitation(1, 'imperial', 'imperial')).toBe(1);
  });

  it('converts millimeters to inches', () => {
    expect(convertPrecipitation(25.4, 'metric', 'imperial')).toBe(1);
  });

  it('converts inches to millimeters', () => {
    expect(convertPrecipitation(1, 'imperial', 'metric')).toBe(25.4);
  });
});

describe('convertWindSpeed', () => {
  it('returns the original value when units are the same', () => {
    expect(convertWindSpeed(100, 'metric', 'metric')).toBe(100);
    expect(convertWindSpeed(62.13712, 'imperial', 'imperial')).toBe(62.13712);
  });

  it('converts kilometers per hour to miles per hour', () => {
    expect(convertWindSpeed(100, 'metric', 'imperial')).toBeCloseTo(62.13712);
  });

  it('converts miles per hour to kilometers per hour', () => {
    expect(convertWindSpeed(62.13712, 'imperial', 'metric')).toBeCloseTo(100);
  });
});
