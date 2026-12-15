import { describe, expect, it } from 'vitest';
import { isCharacterDTO } from './is-character-dto';

const validDTO = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: 'https://rickandmortyapi.com/api/location/1' },
  location: { name: 'Earth', url: 'https://rickandmortyapi.com/api/location/20' },
  image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  url: 'https://rickandmortyapi.com/api/character/2',
  created: '2017-11-04T18:50:21.651Z',
};

describe('isCharacterDTO', () => {
  it('accepts a valid character DTO', () => {
    expect(isCharacterDTO(validDTO)).toBe(true);
  });

  it.each([0, -1, 1.5])('rejects invalid character id: %s', (id) => {
    expect(isCharacterDTO({ ...validDTO, id })).toBe(false);
  });

  it.each([null, [], 'text', 42, true, undefined])('rejects non-object values: %s', (value) => {
    expect(isCharacterDTO(value)).toBe(false);
  });

  it('rejects an object with a missing required field', () => {
    const { name: _name, ...incompleteDTO } = validDTO;

    expect(isCharacterDTO(incompleteDTO)).toBe(false);
  });
});
