import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchData } from './fetch-data';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('fetchData success', () => {
  it('fetches data and returns JSON response', async () => {
    const mockData = { message: 'Success' };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(mockData),
    } as unknown as Response);

    await expect(fetchData('/api/data')).resolves.toEqual(mockData);
    expect(fetch).toHaveBeenCalledWith('/api/data');
  });
});

describe('fetchData authentication errors', () => {
  it('throws an error for 401 response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 401,
    } as Response);

    await expect(fetchData('/api/data')).rejects.toThrow('GitHub API authentication failed.');
  });

  it('throws an error for 403 response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 403,
    } as Response);

    await expect(fetchData('/api/data')).rejects.toThrow(
      'GitHub API access is restricted or the rate limit has been exceeded. Please try again later.',
    );
  });
});

describe('fetchData resource errors', () => {
  it('throws an error for 404 response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 404,
    } as Response);

    await expect(fetchData('/api/data')).rejects.toThrow('The requested resource was not found.');
  });
});

describe('fetchData other HTTP errors', () => {
  it('throws an error for server errors', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    await expect(fetchData('/api/data')).rejects.toThrow(
      'GitHub service is temporarily unavailable. Please try again later.',
    );
  });

  it('throws a generic error for other HTTP statuses', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 400,
    } as Response);

    await expect(fetchData('/api/data')).rejects.toThrow(
      'Something went wrong while loading data. Please try again.',
    );
  });
});

describe('fetchData network errors', () => {
  it('throws a user-friendly error when a network request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network error'));

    await expect(fetchData('/api/data')).rejects.toThrow(
      'Unable to connect to GitHub. Check your internet connection.',
    );
  });
});
