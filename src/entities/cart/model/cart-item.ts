import type { Product } from '../../product/model/product';

export interface CartItem {
  product: Product;
  quantity: number;
}
