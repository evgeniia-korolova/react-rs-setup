import { describe, expect, it, vi, afterEach } from 'vitest';
import { getProducts } from './get-products';

const mockProductDTO = {
  id: 1,
  title: 'Backpack',
  price: 109.95,
  description: 'Everyday backpack.',
  category: "men's clothing",
  image: 'https://example.com/image.jpg',
  rating: {
    rate: 3.9,
    count: 120,
  },
};

function mockFetch(data: unknown, ok = true, status = 200) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok,
    status,
    json: vi.fn().mockResolvedValue(data),
  });

  vi.stubGlobal('fetch', fetchMock);

  return fetchMock;
}

describe('getProducts', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('fetches products and maps DTOs to Product models', async () => {
    const fetchMock = mockFetch([mockProductDTO]);

    const result = await getProducts();

    expect(fetchMock).toHaveBeenCalledWith('https://fakestoreapi.com/products');
    expect(result).toEqual([
      {
        id: 1,
        title: 'Backpack',
        price: 109.95,
        description: 'Everyday backpack.',
        category: "men's clothing",
        imageUrl: 'https://example.com/image.jpg',
        rating: {
          rate: 3.9,
          count: 120,
        },
      },
    ]);
  });

  it('throws an error when the response is not successful', async () => {
    mockFetch(undefined, false, 500);

    await expect(getProducts()).rejects.toThrow('Failed to fetch products: 500');
  });

  it('throws an error when the response contains invalid data', async () => {
    mockFetch([{ id: 1, title: 'Invalid product' }]);

    await expect(getProducts()).rejects.toThrow('Invalid products data received from API');
  });
});
