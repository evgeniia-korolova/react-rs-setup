import { describe, expect, it } from 'vitest';
import { mapCharacterList } from './map-character-list';

const createCharacterDTO = (id: number) => ({
  id,
  name: `Character ${id}`,
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Earth', url: '' },
  image: `https://rickandmortyapi.com/api/character/avatar/${id}.jpeg`,
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  url: `https://rickandmortyapi.com/api/character/${id}`,
  created: '2017-11-04T18:50:21.651Z',
});

const createResponseDTO = () => ({
  info: {
    count: 826,
    pages: 42,
    next: 'https://rickandmortyapi.com/api/character/?page=2',
    prev: null,
  },
  results: [createCharacterDTO(1), createCharacterDTO(2)],
});

describe('mapCharacterList', () => {
  it('maps pagination info and characters', () => {
    const result = mapCharacterList(createResponseDTO());

    expect(result.count).toBe(826);
    expect(result.pages).toBe(42);
    expect(result.next).toBe('https://rickandmortyapi.com/api/character/?page=2');
    expect(result.prev).toBeNull();
    expect(result.characters).toHaveLength(2);
    expect(result.characters[0].id).toBe(1);
    expect(result.characters[1].id).toBe(2);
  });

  it('maps an empty character list', () => {
    const response = createResponseDTO();
    const result = mapCharacterList({ ...response, results: [] });

    expect(result.characters).toEqual([]);
    expect(result.count).toBe(826);
  });
});
