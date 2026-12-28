import { describe, expect, it } from 'vitest';
import type { CartItem } from './cart-item';
import { selectCartItemCount, selectCartTotal } from './cart.selectors';

const cartItems: CartItem[] = [
  {
    product: {
      id: 1,
      title: 'First product',
      price: 25,
      description: 'First product description',
      category: 'electronics',
      imageUrl: '/first.jpg',
      rating: { rate: 4.5, count: 10 },
    },
    quantity: 2,
  },
  {
    product: {
      id: 2,
      title: 'Second product',
      price: 10,
      description: 'Second product description',
      category: 'electronics',
      imageUrl: '/second.jpg',
      rating: { rate: 4, count: 5 },
    },
    quantity: 3,
  },
];

describe('selectCartItemCount', () => {
  it('returns 0 for an empty cart', () => {
    expect(selectCartItemCount([])).toBe(0);
  });

  it('returns the total quantity of all items', () => {
    expect(selectCartItemCount(cartItems)).toBe(5);
  });
});

describe('selectCartTotal', () => {
  it('returns 0 for an empty cart', () => {
    expect(selectCartTotal([])).toBe(0);
  });

  it('calculates the total price of all items', () => {
    expect(selectCartTotal(cartItems)).toBe(80);
  });
});
