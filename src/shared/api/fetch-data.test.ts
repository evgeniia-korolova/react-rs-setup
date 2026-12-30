import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchData } from './fetch-data';

describe('fetchData', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches data and returns JSON response', async () => {
    const mockData = { message: 'Success' };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(mockData),
    } as unknown as Response);

    await expect(fetchData('/api/data')).resolves.toEqual(mockData);
    expect(fetch).toHaveBeenCalledWith('/api/data');
  });

  it('throws an error when response is not ok', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 404,
    } as Response);

    await expect(fetchData('/api/data')).rejects.toThrow('HTTP error! Status: 404');
  });

  it('propagates network errors', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network error'));

    await expect(fetchData('/api/data')).rejects.toThrow('Network error');
  });
});
