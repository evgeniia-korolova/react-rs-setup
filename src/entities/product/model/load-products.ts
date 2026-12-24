import { getProducts } from '../../../entities/product/api/get-products';

export function loadProducts() {
  return getProducts();
}
