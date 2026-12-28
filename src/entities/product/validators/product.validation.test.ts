import { describe, expect, it } from 'vitest';
import { isProductDTO } from './product.validation';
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

describe('isProductDTO', () => {
  it('returns true for a valid product DTO', () => {
    expect(isProductDTO(validProduct)).toBe(true);
  });

  it.each([null, undefined, [], 'product', 123])(
    'returns false for a non-object value: %s',
    (value) => {
      expect(isProductDTO(value)).toBe(false);
    },
  );

  it('returns false when a required field is missing', () => {
    const { title: _title, ...invalidProduct } = validProduct;

    expect(isProductDTO(invalidProduct)).toBe(false);
  });

  it('returns false when a field has an incorrect type', () => {
    const invalidProduct = { ...validProduct, price: '109.95' };

    expect(isProductDTO(invalidProduct)).toBe(false);
  });

  it('returns false when rating is invalid', () => {
    const invalidProduct = {
      ...validProduct,
      rating: { rate: 3.9, count: '120' },
    };

    expect(isProductDTO(invalidProduct)).toBe(false);
  });
});
