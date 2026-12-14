import { describe, expect, it } from 'vitest';
import { getFeatureName } from './get-feature-name';

describe('getFeatureName', () => {
  it.each([
    ['PPL', 'Populated place'],
    ['PPLA', 'Administrative centre'],
    ['PPLC', 'Capital'],
    ['AIRP', 'Airport'],
    ['PPLF', 'Farm village'],
    ['PPLS', 'Populated places'],
  ])('returns a label for feature code %s', (code, expected) => {
    expect(getFeatureName(code)).toBe(expected);
  });

  it('returns Other for an unknown feature code', () => {
    expect(getFeatureName('XXXX')).toBe('Other');
  });

  it('returns Other for an empty string', () => {
    expect(getFeatureName('')).toBe('Other');
  });
});
