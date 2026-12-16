import type { CharactersList } from '../types/characters-list';
import type { CharacterListResponseDTO } from '../types/character-list-response-dto';
import { mapCharacter } from '../../../character/model/mappers/map-character';

export function mapCharacterList(dto: CharacterListResponseDTO): CharactersList {
  return {
    count: dto.info.count,
    pages: dto.info.pages,
    next: dto.info.next,
    prev: dto.info.prev,
    characters: dto.results.map(mapCharacter),
  };
}
