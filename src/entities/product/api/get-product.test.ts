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
  it('throws a Response with the HTTP status when the request fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    const error = await getProduct(1).catch((caughtError: unknown) => caughtError);

    expect(error).toBeInstanceOf(Response);
    expect(error).toMatchObject({ status: 500 });
  });

  it('throws a 404 Response when the product is not found', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
      }),
    );

    const error = await getProduct(999).catch((caughtError: unknown) => caughtError);

    expect(error).toBeInstanceOf(Response);
    expect(error).toMatchObject({ status: 404 });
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
