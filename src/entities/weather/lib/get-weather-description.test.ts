import { getWeatherDescription } from './get-weather-description';

describe('getWeatherDescription', () => {
  describe('known weather codes', () => {
    it.each([
      [0, 'Clear sky'],
      [3, 'Overcast'],
      [61, 'Slight rain'],
      [71, 'Slight snow fall'],
      [95, 'Thunderstorm'],
    ])('returns description for code %s', (code, expected) => {
      expect(getWeatherDescription(code)).toBe(expected);
    });
  });

  describe('unknown weather codes', () => {
    it.each([-1, 4, 100, 999])('returns fallback for code %s', (code) => {
      expect(getWeatherDescription(code)).toBe('Unknown weather conditions');
    });
  });
});
