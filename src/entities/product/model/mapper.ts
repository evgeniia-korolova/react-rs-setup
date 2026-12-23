import type { Product } from './product';
import type { ProductDTO } from './product-dto';

export function mapProductDTO(dto: ProductDTO): Product {
  return {
    id: dto.id,
    title: dto.title,
    price: dto.price,
    description: dto.description,
    category: dto.category,
    imageUrl: dto.image,
    rating: {
      rate: dto.rating.rate,
      count: dto.rating.count,
    },
  };
}
