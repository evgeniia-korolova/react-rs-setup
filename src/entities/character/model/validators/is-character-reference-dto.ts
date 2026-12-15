import { isRecord } from './is-record';
import type { CharacterReferenceDTO } from '../types/character-dto';

export function isCharacterReferenceDTO(value: unknown): value is CharacterReferenceDTO {
  return isRecord(value) && typeof value.name === 'string' && typeof value.url === 'string';
}
