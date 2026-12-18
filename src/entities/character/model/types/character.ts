import type { CharacterReference } from './character-reference';

export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';

export type CharacterGender = 'Female' | 'Male' | 'Genderless' | 'unknown';

export interface Character {
  id: number;
  name: string;
  status: CharacterStatus;
  species: string;
  type: string | null;
  gender: CharacterGender;
  origin: CharacterReference;
  location: CharacterReference;
  image: string;
  episodes: string[];
}
