import { getCharacter } from '../api/get-character';

export function loadCharacterDetails({
  params,
  request,
}: {
  params: { characterId?: string };
  request: Request;
}) {
  const id = Number(params.characterId);

  if (!Number.isInteger(id) || id < 1) {
    throw new Response('Character not found', { status: 404 });
  }

  return getCharacter({
    id,
    signal: request.signal,
  });
}
