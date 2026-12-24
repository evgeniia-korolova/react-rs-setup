import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import ProductCard from './ProductCard';
import { useCartStore } from '../../cart/model/cart.store';
import type { Product } from '../../product/model/product';

const product: Product = {
  id: 1,
  title: 'Test product',
  price: 99.99,
  description: 'Test description',
  category: 'electronics',
  imageUrl: 'https://example.com/image.jpg',
  rating: {
    rate: 4.5,
    count: 10,
  },
};

describe('ProductCard', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it('adds product to cart when button is clicked', async () => {
    const user = userEvent.setup();

    render(<ProductCard product={product} />);

    await user.click(screen.getByRole('button', { name: /add to cart/iu }));

    expect(useCartStore.getState().items).toEqual([{ product, quantity: 1 }]);
  });

  it('increases product quantity when button is clicked again', async () => {
    const user = userEvent.setup();

    render(<ProductCard product={product} />);

    const button = screen.getByRole('button', { name: /add to cart/iu });

    await user.click(button);
    await user.click(button);

    expect(useCartStore.getState().items).toEqual([{ product, quantity: 2 }]);
  });
});
