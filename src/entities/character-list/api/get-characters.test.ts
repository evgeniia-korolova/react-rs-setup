import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacters } from './get-characters';
import { validResponse } from './get-characters.fixtures';

const fetchMock = vi.fn<typeof fetch>();

describe('getCharacters', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('fetches and maps characters', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(validResponse)));

    const result = await getCharacters({
      page: 2,
      search: ' Morty ',
    });

    expect(result.characters[0].name).toBe('Morty Smith');
    expect(result.count).toBe(826);

    const requestUrl = fetchMock.mock.calls[0]?.[0];

    expect(requestUrl).toBeInstanceOf(URL);

    if (requestUrl instanceof URL) {
      expect(requestUrl.searchParams.get('page')).toBe('2');
      expect(requestUrl.searchParams.get('name')).toBe('Morty');
    }
  });

  it('throws an error when the response is not ok', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));

    await expect(getCharacters({ page: 1, search: '' })).rejects.toMatchObject({
      status: 500,
    });
  });
});

describe('getCharacters errors', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('throws an error when the response has invalid data', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ invalid: true })));

    await expect(getCharacters({ page: 1, search: '' })).rejects.toThrow(
      'Invalid characters response',
    );
  });

  it('passes AbortSignal to fetch and propagates cancellation', async () => {
    const controller = new AbortController();
    const abortError = new DOMException('Aborted', 'AbortError');

    fetchMock.mockRejectedValue(abortError);

    await expect(
      getCharacters({
        page: 1,
        search: '',
        signal: controller.signal,
      }),
    ).rejects.toBe(abortError);

    expect(fetchMock).toHaveBeenCalledWith(expect.any(URL), {
      signal: controller.signal,
    });
  });

  it('throws when the response contains invalid JSON', async () => {
    fetchMock.mockResolvedValue(new Response('not valid JSON'));

    await expect(getCharacters({ page: 1, search: '' })).rejects.toThrow();
  });
});
