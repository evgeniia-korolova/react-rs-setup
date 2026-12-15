import type { Character } from '../../../character/model/types/character';

export interface CharacterList {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
  characters: Character[];
}
