import { describe, expect, it, vi } from 'vitest';
import { getCharacter } from '../api/get-character';
import { loadCharacterDetails } from './loadCharacterDetails';

vi.mock('../api/get-character', () => ({
  getCharacter: vi.fn(),
}));

describe('loadCharacterDetails', () => {
  it('loads character by ID and passes request signal', () => {
    const controller = new AbortController();
    const request = new Request('http://localhost/characters/1', {
      signal: controller.signal,
    });

    loadCharacterDetails({
      params: { characterId: '1' },
      request,
    });

    expect(getCharacter).toHaveBeenCalledWith({
      id: 1,
      signal: request.signal,
    });
  });

  it.each(['', '0', '-1', '1.5', 'abc'])(
    'throws 404 for invalid character ID: %s',
    (characterId) => {
      const request = new Request('http://localhost/characters/test');

      expect(() =>
        loadCharacterDetails({
          params: { characterId },
          request,
        }),
      ).toThrow(
        expect.objectContaining({
          status: 404,
        }),
      );

      expect(getCharacter).not.toHaveBeenCalled();
    },
  );
});
