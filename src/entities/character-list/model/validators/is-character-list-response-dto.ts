import { isCharacterDTO } from '../../../character/model/validators/is-character-dto';
import { isRecord } from '../../../character/model/validators/is-record';
import type { CharacterListResponseDTO } from '../types/character-list-response-dto';

export function isCharacterListResponseDTO(value: unknown): value is CharacterListResponseDTO {
  return (
    isRecord(value) &&
    isRecord(value.info) &&
    typeof value.info.count === 'number' &&
    typeof value.info.pages === 'number' &&
    (typeof value.info.next === 'string' || value.info.next === null) &&
    (typeof value.info.prev === 'string' || value.info.prev === null) &&
    Array.isArray(value.results) &&
    value.results.every(isCharacterDTO)
  );
}
