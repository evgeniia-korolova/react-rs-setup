import type { CharacterDTO } from '../../src/entities/character/model/types/character-dto';
import type { CharacterListResponseDTO } from '../../src/entities/character-list/model/types/character-list-response-dto';

export const rickSanchez = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Earth', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  url: 'https://rickandmortyapi.com/api/character/1',
  created: '2017-11-04T18:48:46.250Z',
} satisfies CharacterDTO;

export const mortySmith = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Earth', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  episode: ['https://rickandmortyapi.com/api/episode/1'],
  url: 'https://rickandmortyapi.com/api/character/2',
  created: '2017-11-04T18:50:21.651Z',
} satisfies CharacterDTO;

export const summerSmith = {
  ...mortySmith,
  id: 3,
  name: 'Summer Smith',
  gender: 'Female',
  image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
  url: 'https://rickandmortyapi.com/api/character/3',
} satisfies CharacterDTO;

export const bethSmith = {
  ...mortySmith,
  id: 4,
  name: 'Beth Smith',
  gender: 'Female',
  image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
  url: 'https://rickandmortyapi.com/api/character/4',
} satisfies CharacterDTO;

export const characterListPage1 = {
  info: {
    count: 4,
    pages: 2,
    next: 'https://rickandmortyapi.com/api/character/?page=2',
    prev: null,
  },
  results: [rickSanchez, mortySmith],
} satisfies CharacterListResponseDTO;

export const characterListPage2 = {
  info: {
    count: 4,
    pages: 2,
    next: null,
    prev: 'https://rickandmortyapi.com/api/character/?page=1',
  },
  results: [summerSmith, bethSmith],
} satisfies CharacterListResponseDTO;

export const rickSearchResponse = {
  info: {
    count: 1,
    pages: 1,
    next: null,
    prev: null,
  },
  results: [rickSanchez],
} satisfies CharacterListResponseDTO;
