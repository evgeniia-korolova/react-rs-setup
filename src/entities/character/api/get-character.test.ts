import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacter } from './get-character';
import { validCharacterResponse } from './get-character.fixtures';

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('getCharacter', () => {
  it('fetches and maps a character', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(validCharacterResponse)));

    const result = await getCharacter({ id: 2 });

    expect(result.name).toBe('Morty Smith');
    expect(fetchMock).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character/2', {
      signal: undefined,
    });
  });

  it('throws an error when the response has invalid data', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ invalid: true })));

    await expect(getCharacter({ id: 2 })).rejects.toThrow('Invalid character response');
  });

  it('passes AbortSignal to fetch and propagates cancellation', async () => {
    const controller = new AbortController();
    const abortError = new DOMException('Aborted', 'AbortError');
    fetchMock.mockRejectedValue(abortError);

    await expect(getCharacter({ id: 2, signal: controller.signal })).rejects.toBe(abortError);

    expect(fetchMock).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character/2', {
      signal: controller.signal,
    });
  });

  it('throws when the response contains invalid JSON', async () => {
    fetchMock.mockResolvedValue(new Response('not valid JSON'));

    await expect(getCharacter({ id: 2 })).rejects.toThrow();
  });
});

describe('HTTP errors', () => {
  it('preserves the 404 response status', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 404 }));

    await expect(getCharacter({ id: 999 })).rejects.toMatchObject({
      status: 404,
    });
  });

  it('preserves the 429 response status', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 429 }));

    await expect(getCharacter({ id: 999 })).rejects.toMatchObject({
      status: 429,
    });
  });
});
