import { describe, expect, it } from 'vitest';
import { mapCurrentWeather } from './map-current-weather';

describe('mapCurrentWeather', () => {
  it('maps API response to the Weather model', () => {
    const dto = {
      time: 1_765_000_000,
      temperature_2m: 12.5,
      precipitation: 0.2,
      wind_speed_10m: 15.3,
      weather_code: 3,
    };

    expect(mapCurrentWeather(dto, 'metric')).toEqual({
      temperature: 12.5,
      precipitation: 0.2,
      windSpeed: 15.3,
      code: 3,
      fetchedAt: 1_765_000_000_000,
      units: 'metric',
    });
  });

  it('preserves imperial units', () => {
    const dto = {
      time: 1_765_000_000,
      temperature_2m: 54.5,
      precipitation: 0.1,
      wind_speed_10m: 9.5,
      weather_code: 0,
    };

    expect(mapCurrentWeather(dto, 'imperial').units).toBe('imperial');
  });
});
