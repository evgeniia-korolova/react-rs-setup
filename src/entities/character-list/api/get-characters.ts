import { mapCharacterList } from '../model/mappers/map-character-list';
import type { CharactersList } from '../model/types/characters-list';
import { isCharacterListResponseDTO } from '../model/validators/is-character-list-response-dto';

const API_URL = 'https://rickandmortyapi.com/api/character';

interface GetCharactersParams {
  page: number;
  search: string;
  signal?: AbortSignal;
}

export async function getCharacters({
  page,
  search,
  signal,
}: GetCharactersParams): Promise<CharactersList> {
  const url = new URL(API_URL);

  url.searchParams.set('page', String(page));

  if (search.trim()) {
    url.searchParams.set('name', search.trim());
  }

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Response(`Failed to fetch characters: ${response.status}`, {
      status: response.status,
    });
  }

  const data: unknown = await response.json();

  if (!isCharacterListResponseDTO(data)) {
    throw new Error('Invalid characters response');
  }

  return mapCharacterList(data);
}
