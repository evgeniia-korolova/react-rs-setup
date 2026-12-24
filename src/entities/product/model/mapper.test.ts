import { describe, expect, it } from 'vitest';
import { mapProductDTO } from './mapper';
import type { ProductDTO } from './product-dto';

const productDTO: ProductDTO = {
  id: 1,
  title: 'Fjallraven Backpack',
  price: 109.95,
  description: 'Your perfect pack for everyday use.',
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
  rating: {
    rate: 3.9,
    count: 120,
  },
};

const FALLBACK_IMAGE = '/images/product-placeholder.png';

describe('mapProductDTO', () => {
  it('maps all product fields correctly', () => {
    const result = mapProductDTO(productDTO);

    expect(result).toEqual({
      id: 1,
      title: 'Fjallraven Backpack',
      price: 109.95,
      description: 'Your perfect pack for everyday use.',
      category: "men's clothing",
      imageUrl: productDTO.image,
      rating: {
        rate: 3.9,
        count: 120,
      },
    });
  });

  it('maps image to imageUrl', () => {
    const result = mapProductDTO(productDTO);

    expect(result).toHaveProperty('imageUrl', productDTO.image);
    expect(result).not.toHaveProperty('image');
  });

  it('creates a new rating object', () => {
    const result = mapProductDTO(productDTO);

    expect(result.rating).toEqual(productDTO.rating);
    expect(result.rating).not.toBe(productDTO.rating);
  });

  it('uses a fallback image when image URL is empty', () => {
    const result = mapProductDTO({ ...productDTO, image: '' });

    expect(result.imageUrl).toBe(FALLBACK_IMAGE);
  });

  it('uses a fallback image when image URL contains only whitespace', () => {
    const result = mapProductDTO({ ...productDTO, image: '   ' });

    expect(result.imageUrl).toBe(FALLBACK_IMAGE);
  });
});
