import type { Product } from '../model/product';
import { mapProductDTO } from '../model/mapper';
import { isProductDTO } from '../validators/product.validation';

const PRODUCT_URL = 'https://fakestoreapi.com/products';

export async function getProduct(id: number): Promise<Product> {
  const response = await fetch(`${PRODUCT_URL}/${id}`);

  if (!response.ok) {
    throw new Response(`Failed to fetch product: ${response.status}`, {
      status: response.status,
    });
  }

  const data: unknown = await response.json();

  if (!isProductDTO(data)) {
    throw new Error('Invalid product data received from API');
  }

  return mapProductDTO(data);
}
