import { isCharacterDTO } from '../model/validators/is-character-dto';
import { mapCharacter } from '../model/mappers/map-character';
import type { Character } from '../model/types/character';

const API_URL = 'https://rickandmortyapi.com/api/character';

interface GetCharacterParams {
  id: number;
  signal?: AbortSignal;
}

export async function getCharacter({ id, signal }: GetCharacterParams): Promise<Character> {
  const response = await fetch(`${API_URL}/${id}`, { signal });

  if (!response.ok) {
    throw new Response('Character not found', {
      status: response.status,
    });
  }

  const data: unknown = await response.json();

  if (!isCharacterDTO(data)) {
    throw new Error('Invalid character response');
  }

  return mapCharacter(data);
}
