import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import ProductCard from './ProductCard';
import { useCartStore } from '../../cart/model/cart.store';
import type { Product } from '../../product/model/product';
import { MemoryRouter } from 'react-router';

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

beforeEach(() => {
  useCartStore.getState().clearCart();
});

describe('ProductCard', () => {
  it('adds product to cart when button is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <ProductCard product={product} />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: /add to cart/iu }));

    expect(useCartStore.getState().items).toEqual([{ product, quantity: 1 }]);
  });

  it('increases product quantity when button is clicked again', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <ProductCard product={product} />
      </MemoryRouter>,
    );

    const button = screen.getByRole('button', {
      name: /add to cart/iu,
    });

    await user.click(button);
    await user.click(button);

    expect(useCartStore.getState().items).toEqual([{ product, quantity: 2 }]);
  });
});

describe('ProductCard navigation', () => {
  it('renders details link with product id', () => {
    render(
      <MemoryRouter>
        <ProductCard product={product} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: /details/iu })).toHaveAttribute('href', '/products/1');
  });

  it('does not add product to cart when details link is clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <ProductCard product={product} />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('link', { name: /details/iu }));

    expect(useCartStore.getState().items).toEqual([]);
  });
});
