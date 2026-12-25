import { act, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { CartTotal } from './CartTotal';
import type { Product } from '../../../entities/product/model/product';
import { useCartStore } from '../../../entities/cart/model/cart.store';

const firstProduct: Product = {
  id: 1,
  title: 'First product',
  price: 25,
  description: 'First product description',
  category: 'electronics',
  imageUrl: '/first.jpg',
  rating: { rate: 4.5, count: 10 },
};

const secondProduct: Product = {
  id: 2,
  title: 'Second product',
  price: 10,
  description: 'Second product description',
  category: 'electronics',
  imageUrl: '/second.jpg',
  rating: { rate: 4, count: 5 },
};

beforeEach(() => {
  useCartStore.getState().clearCart();
});

describe('CartTotal', () => {
  it('renders the total for an empty cart', () => {
    render(<CartTotal />);

    expect(screen.getByText('Total: $0.00')).toBeInTheDocument();
  });

  it('renders the total price of all cart items', () => {
    useCartStore.getState().addItem(firstProduct);
    useCartStore.getState().addItem(secondProduct);

    useCartStore.getState().updateQuantity(1, 2);

    render(<CartTotal />);

    expect(screen.getByText('Total: $60.00')).toBeInTheDocument();
  });

  it('updates the total when quantity changes', () => {
    useCartStore.getState().addItem(firstProduct);

    render(<CartTotal />);

    expect(screen.getByText('Total: $25.00')).toBeInTheDocument();

    act(() => {
      useCartStore.getState().updateQuantity(firstProduct.id, 2);
    });

    expect(screen.getByText('Total: $50.00')).toBeInTheDocument();
  });
});
