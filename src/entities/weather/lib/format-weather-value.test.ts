import { describe, expect, it } from 'vitest';
import { formatWeatherValue } from './format-weather-value';

describe('formatWeatherValue', () => {
  describe('integer values', () => {
    it.each([0, 12, -5])('formats %s without decimal places', (value) => {
      expect(formatWeatherValue(value)).toBe(String(value));
    });
  });

  describe('decimal values', () => {
    it.each([
      [12.34, '12.3'],
      [12.36, '12.4'],
      [0.05, '0.1'],
      [-2.56, '-2.6'],
    ])('formats %s with one decimal place', (value, expected) => {
      expect(formatWeatherValue(value)).toBe(expected);
    });
  });
});
