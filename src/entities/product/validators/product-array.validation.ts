import type { ProductDTO } from '../model/product-dto';
import { isProductDTO } from './product.validation';

export function isProductDTOArray(value: unknown): value is ProductDTO[] {
  return Array.isArray(value) && value.every((item) => isProductDTO(item));
}
