import { describe, expect, it, vi } from 'vitest';
import { getProduct } from '../api/get-product';
import { loadProduct } from './load-product';
import type { LoaderFunctionArgs } from 'react-router';
import { RouterContextProvider } from 'react-router';

vi.mock('../api/get-product', () => ({
  getProduct: vi.fn(),
}));

function createLoaderArgs(productId: string): LoaderFunctionArgs {
  const url = new URL(`http://localhost/products/${productId}`);
  return {
    params: { productId },
    request: new Request('http://localhost/products'),
    context: new RouterContextProvider(),
    url,
    pattern: '/products/:productId',
  };
}

describe('loadProduct', () => {
  it('loads a product by ID', async () => {
    const product = { id: 1, title: 'Test product' };
    vi.mocked(getProduct).mockResolvedValue(product as never);

    const result = await loadProduct(createLoaderArgs('1'));

    expect(getProduct).toHaveBeenCalledWith(1);
    expect(result).toBe(product);
  });

  it('throws 404 for an invalid product ID', () => {
    try {
      loadProduct(createLoaderArgs('invalid'));
      throw new Error('Expected loader to throw');
    } catch (error) {
      expect(error).toBeInstanceOf(Response);
      expect((error as Response).status).toBe(404);
    }
  });

  it('propagates API errors', async () => {
    const error = new Error('API error');
    vi.mocked(getProduct).mockRejectedValue(error);

    await expect(loadProduct({ params: { productId: '1' } } as never)).rejects.toBe(error);
  });
});
