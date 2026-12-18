import { describe, expect, it } from 'vitest';
import { mapCharacter } from './map-character';
import type { CharacterDTO } from '../types/character-dto';

const createCharacterDTO = (overrides: Partial<CharacterDTO> = {}): CharacterDTO => ({
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: 'https://rickandmortyapi.com/api/location/1' },
  location: { name: 'Earth', url: 'https://rickandmortyapi.com/api/location/20' },
  image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  episode: [
    'https://rickandmortyapi.com/api/episode/1',
    'https://rickandmortyapi.com/api/episode/2',
  ],
  url: 'https://rickandmortyapi.com/api/character/2',
  created: '2017-11-04T18:50:21.651Z',
  ...overrides,
});

describe('mapCharacter', () => {
  it('maps API character data to the domain model', () => {
    const result = mapCharacter(createCharacterDTO());

    expect(result).toMatchObject({
      id: 2,
      name: 'Morty Smith',
      status: 'Alive',
      species: 'Human',
      type: null,
      gender: 'Male',
      episodes: expect.any(Array),
    });
  });

  it('preserves reference names and converts empty URLs to null', () => {
    const dto = createCharacterDTO({
      origin: { name: 'unknown', url: '' },
      location: { name: 'unknown', url: '' },
    });

    const result = mapCharacter(dto);

    expect(result.origin).toEqual({ name: 'unknown', url: null });
    expect(result.location).toEqual({ name: 'unknown', url: null });
  });
});

describe('mapCharacter unexpected values', () => {
  it('maps unknown status and gender to unknown', () => {
    const dto = createCharacterDTO({ status: 'Missing', gender: 'Other' });

    const result = mapCharacter(dto);

    expect(result.status).toBe('unknown');
    expect(result.gender).toBe('unknown');
  });

  it('preserves non-empty character type', () => {
    const result = mapCharacter(createCharacterDTO({ type: 'Human with antennae' }));

    expect(result.type).toBe('Human with antennae');
  });
});
