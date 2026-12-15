import { isRecord } from './is-record';
import type { CharacterDTO } from '../types/character-dto';
import { isCharacterReferenceDTO } from './is-character-reference-dto';

export function isCharacterDTO(value: unknown): value is CharacterDTO {
  return (
    isRecord(value) &&
    typeof value.id === 'number' &&
    Number.isInteger(value.id) &&
    value.id > 0 &&
    typeof value.name === 'string' &&
    typeof value.status === 'string' &&
    typeof value.species === 'string' &&
    typeof value.type === 'string' &&
    typeof value.gender === 'string' &&
    isCharacterReferenceDTO(value.origin) &&
    isCharacterReferenceDTO(value.location) &&
    typeof value.image === 'string' &&
    Array.isArray(value.episode) &&
    value.episode.every((episode) => typeof episode === 'string') &&
    typeof value.url === 'string' &&
    typeof value.created === 'string'
  );
}
