import type { Character } from '../../../character/model/types/character';

export interface CharactersList {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
  characters: Character[];
}
