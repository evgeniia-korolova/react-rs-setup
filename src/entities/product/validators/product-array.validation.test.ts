import { describe, expect, it } from 'vitest';
import { isProductDTOArray } from './product-array.validation';
import type { ProductDTO } from '../model/product-dto';

const validProduct: ProductDTO = {
  id: 1,
  title: 'Backpack',
  price: 109.95,
  description: 'Everyday backpack.',
  category: "men's clothing",
  image: 'https://example.com/image.jpg',
  rating: {
    rate: 3.9,
    count: 120,
  },
};

describe('isProductDTOArray', () => {
  it('returns true for an array of valid product DTOs', () => {
    expect(isProductDTOArray([validProduct, { ...validProduct, id: 2 }])).toBe(true);
  });

  it('returns true for an empty array', () => {
    expect(isProductDTOArray([])).toBe(true);
  });

  it('returns false for a non-array value', () => {
    expect(isProductDTOArray(validProduct)).toBe(false);
  });

  it('returns false when the array contains an invalid item', () => {
    expect(isProductDTOArray([validProduct, { id: 2 }])).toBe(false);
  });

  it('returns false when the array contains mixed types', () => {
    expect(isProductDTOArray([validProduct, null])).toBe(false);
  });
});
