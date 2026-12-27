import { afterEach, describe, expect, it, vi } from 'vitest';
import { getProduct } from './get-product';

const mockProductDTO = {
  id: 1,
  title: 'Test product',
  price: 99.99,
  description: 'Test description',
  category: 'electronics',
  image: 'https://example.com/image.jpg',
  rating: {
    rate: 4.5,
    count: 10,
  },
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('getProduct', () => {
  it('fetches and maps a product', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue(mockProductDTO),
      }),
    );

    const result = await getProduct(1);

    expect(fetch).toHaveBeenCalledWith('https://fakestoreapi.com/products/1');

    expect(result).toEqual({
      id: 1,
      title: 'Test product',
      price: 99.99,
      description: 'Test description',
      category: 'electronics',
      imageUrl: 'https://example.com/image.jpg',
      rating: {
        rate: 4.5,
        count: 10,
      },
    });
  });
});

describe('getProduct error handling', () => {
  it('throws an error when the request fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    await expect(getProduct(1)).rejects.toThrow('Failed to fetch product: 500');
  });

  it('throws an error when the response contains invalid data', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue({
          ...mockProductDTO,
          rating: null,
        }),
      }),
    );

    await expect(getProduct(1)).rejects.toThrow('Invalid product data received from API');
  });
});
