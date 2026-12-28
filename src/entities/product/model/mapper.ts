import type { Product } from './product';
import type { ProductDTO } from './product-dto';

const FALLBACK_IMAGE = '/images/product-placeholder.png';

export function mapProductDTO(dto: ProductDTO): Product {
  return {
    id: dto.id,
    title: dto.title,
    price: dto.price,
    description: dto.description,
    category: dto.category,
    imageUrl: dto.image.trim() || FALLBACK_IMAGE,
    rating: {
      rate: dto.rating.rate,
      count: dto.rating.count,
    },
  };
}
