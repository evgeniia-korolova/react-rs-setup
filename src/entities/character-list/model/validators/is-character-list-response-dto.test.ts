import { describe, expect, it } from 'vitest';
import { isCharacterListResponseDTO } from './is-character-list-response-dto';

const validResponse = {
  info: {
    count: 826,
    pages: 42,
    next: 'https://rickandmortyapi.com/api/character/?page=2',
    prev: null,
  },
  results: [
    {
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
    },
  ],
};

describe('isCharacterListResponseDTO', () => {
  it('accepts a valid response', () => {
    expect(isCharacterListResponseDTO(validResponse)).toBe(true);
  });

  it('accepts an empty results array', () => {
    expect(isCharacterListResponseDTO({ ...validResponse, results: [] })).toBe(true);
  });

  it.each([null, [], 'text', 42, true, undefined])('rejects non-object values: %s', (value) => {
    expect(isCharacterListResponseDTO(value)).toBe(false);
  });

  it('rejects invalid pagination info', () => {
    expect(
      isCharacterListResponseDTO({
        ...validResponse,
        info: { ...validResponse.info, next: 42 },
      }),
    ).toBe(false);
  });

  it('rejects non-array results', () => {
    expect(isCharacterListResponseDTO({ ...validResponse, results: null })).toBe(false);
  });

  it('rejects an invalid character in results', () => {
    expect(
      isCharacterListResponseDTO({
        ...validResponse,
        results: [{ ...validResponse.results[0], id: 'invalid' }],
      }),
    ).toBe(false);
  });
});
