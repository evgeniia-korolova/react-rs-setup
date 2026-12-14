import { afterEach, describe, expect, it, vi } from 'vitest';
import { searchLocations } from './searchLocations';
import type { LocationResponseDto } from '../model/types/location-response-dto';

const mockLocation = {
  id: 123456,
  name: 'Odesa',
  latitude: 46.48,
  longitude: 30.73,
  country: 'Ukraine',
  country_code: 'UA',
  feature_code: 'PPLA',
  timezone: 'Europe/Kyiv',
  admin1: 'Odesa Oblast',
} satisfies LocationResponseDto['results'][number];

const mockResponse = {
  results: [mockLocation],
  generationtime_ms: 0.2,
} satisfies LocationResponseDto;

const fetchMock = vi.fn<typeof fetch>();

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('searchLocations', () => {
  it('returns an empty array for an empty query without calling fetch', async () => {
    vi.stubGlobal('fetch', fetchMock);

    const result = await searchLocations('   ');

    expect(result).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns locations for a successful response', async () => {
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockResolvedValue(new Response(JSON.stringify(mockResponse), { status: 200 }));

    const result = await searchLocations(' Odesa ');

    expect(result).toEqual([
      {
        id: 123456,
        name: 'Odesa',
        latitude: 46.48,
        longitude: 30.73,
        country: 'Ukraine',
        region: 'Odesa Oblast',
        featureCode: 'PPLA',
        featureName: 'Administrative centre',
      },
    ]);
    expect(fetchMock).toHaveBeenCalledOnce();

    const [requestUrl] = fetchMock.mock.calls[0] ?? [];
    expect(requestUrl).toBeDefined();

    const url = new URL(String(requestUrl));
    expect(url.searchParams.get('name')).toBe('Odesa');
    expect(url.searchParams.get('count')).toBe('10');
    expect(url.searchParams.get('language')).toBe('en');
    expect(url.searchParams.get('format')).toBe('json');
  });
});

describe('searchLocations', () => {
  it('throws an error for a 404 response', async () => {
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockResolvedValue(new Response(null, { status: 404 }));

    await expect(searchLocations('Unknown')).rejects.toThrow('Geocoding request failed: 404');
  });

  it('throws an error for other HTTP errors', async () => {
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));

    await expect(searchLocations('Odesa')).rejects.toThrow('Geocoding request failed: 500');
  });

  it('propagates network errors', async () => {
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(searchLocations('Odesa')).rejects.toThrow('Failed to fetch');
  });

  it('propagates JSON parsing errors', async () => {
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockResolvedValue(new Response('invalid JSON', { status: 200 }));

    await expect(searchLocations('Odesa')).rejects.toThrow();
  });
});

describe('searchLocations', () => {
  it('throws an error for an invalid response structure', async () => {
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({
          results: [{ id: 'invalid' }],
          generationtime_ms: 0.2,
        }),
        { status: 200 },
      ),
    );

    await expect(searchLocations('Odesa')).rejects.toThrow('Invalid geocoding response');
  });

  it('returns an empty array when no locations are found', async () => {
    vi.stubGlobal('fetch', fetchMock);

    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({
          results: [],
          generationtime_ms: 0.1,
        }),
        { status: 200 },
      ),
    );

    const result = await searchLocations('Unknown place');

    expect(result).toEqual([]);
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
