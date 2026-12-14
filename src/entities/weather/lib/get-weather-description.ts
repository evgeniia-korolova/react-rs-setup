import { WEATHER_CODE_LABELS } from '../model/weather-code-labels';

export function getWeatherDescription(code: number): string {
  return Object.hasOwn(WEATHER_CODE_LABELS, code)
    ? WEATHER_CODE_LABELS[code as keyof typeof WEATHER_CODE_LABELS]
    : 'Unknown weather conditions';
}
