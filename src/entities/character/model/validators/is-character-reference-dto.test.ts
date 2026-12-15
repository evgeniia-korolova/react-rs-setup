import { describe, expect, it } from 'vitest';
import { isCharacterReferenceDTO } from './is-character-reference-dto';

describe('isCharacterReferenceDTO', () => {
  it('accepts a valid reference', () => {
    expect(
      isCharacterReferenceDTO({
        name: 'Earth',
        url: 'https://rickandmortyapi.com/api/location/1',
      }),
    ).toBe(true);
  });

  it('accepts an empty URL', () => {
    expect(isCharacterReferenceDTO({ name: 'unknown', url: '' })).toBe(true);
  });

  it.each([null, [], {}, { name: 'Earth' }, { name: 'Earth', url: 42 }, { name: 42, url: '' }])(
    'rejects invalid reference: %s',
    (value) => {
      expect(isCharacterReferenceDTO(value)).toBe(false);
    },
  );
});
