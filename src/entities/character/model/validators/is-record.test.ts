import { describe, expect, it } from 'vitest';
import { isRecord } from './is-record';

describe('isRecord', () => {
  it('accepts plain objects', () => {
    expect(isRecord({ name: 'Morty' })).toBe(true);
  });

  it.each([null, [], 'text', 42, true, undefined])('rejects non-object values: %s', (value) => {
    expect(isRecord(value)).toBe(false);
  });
});
