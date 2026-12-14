import { describe, expect, it } from 'vitest';
import { getWeatherIcon } from './get-weather-icon';

describe('getWeatherIcon', () => {
  it.each([
    [0, '☀️'],
    [1, '🌤️'],
    [2, '🌤️'],
    [3, '☁️'],
    [45, '🌫️'],
    [48, '🌫️'],
    [51, '🌦️'],
    [53, '🌦️'],
    [55, '🌦️'],
    [56, '🌦️'],
    [57, '🌦️'],
    [61, '🌧️'],
    [63, '🌧️'],
    [65, '🌧️'],
    [66, '🌧️'],
    [67, '🌧️'],
    [80, '🌧️'],
    [81, '🌧️'],
    [82, '🌧️'],
    [71, '❄️'],
    [73, '❄️'],
    [75, '❄️'],
    [77, '❄️'],
    [85, '❄️'],
    [86, '❄️'],
    [95, '⛈️'],
    [96, '⛈️'],
    [99, '⛈️'],
    [-1, '🌡️'],
    [100, '🌡️'],
  ])('returns the expected icon for weather code %i', (code, expectedIcon) => {
    expect(getWeatherIcon(code)).toBe(expectedIcon);
  });
});
