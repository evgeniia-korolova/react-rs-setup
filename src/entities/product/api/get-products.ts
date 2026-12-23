import type { Product } from '../model/product';
import { mapProductDTO } from '../model/mapper';
import { isProductDTOArray } from '../validators/product-array.validation';

const PRODUCTS_URL = 'https://fakestoreapi.com/products';

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!isProductDTOArray(data)) {
    throw new Error('Invalid products data received from API');
  }

  return data.map((dto) => mapProductDTO(dto));
}
