import type { ProductDTO } from '../model/product-dto';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isProductDTO(value: unknown): value is ProductDTO {
  if (!isRecord(value)) {
    return false;
  }

  const rating = value.rating;

  return (
    typeof value.id === 'number' &&
    Number.isInteger(value.id) &&
    typeof value.title === 'string' &&
    typeof value.price === 'number' &&
    Number.isFinite(value.price) &&
    typeof value.description === 'string' &&
    typeof value.category === 'string' &&
    typeof value.image === 'string' &&
    isRecord(rating) &&
    typeof rating.rate === 'number' &&
    Number.isFinite(rating.rate) &&
    typeof rating.count === 'number' &&
    Number.isInteger(rating.count)
  );
}
