import type { CharacterDTO } from '../../../character/model/types/character-dto';
import type { CharacterListInfoDTO } from './character-list-info-dto';

export interface CharacterListResponseDTO {
  info: CharacterListInfoDTO;
  results: CharacterDTO[];
}
