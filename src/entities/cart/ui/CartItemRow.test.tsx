import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CartItemRow } from './CartItemRow';
import type { CartItem } from '../model/cart-item';

const cartItem: CartItem = {
  product: {
    id: 1,
    title: 'Test product',
    price: 25,
    description: 'Test product description',
    category: 'electronics',
    imageUrl: '/test-image.jpg',
    rating: {
      rate: 4.5,
      count: 10,
    },
  },
  quantity: 2,
};

describe('CartItemRow', () => {
  it('renders product information', () => {
    render(
      <ul>
        <CartItemRow item={cartItem} onUpdateQuantity={vi.fn()} onRemove={vi.fn()} />
      </ul>,
    );

    expect(screen.getByRole('heading', { name: 'Test product' })).toBeInTheDocument();
    expect(screen.getByText('$25.00 / item')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Product quantity' })).toHaveValue('2');
  });

  it('calculates the subtotal', () => {
    render(
      <ul>
        <CartItemRow item={cartItem} onUpdateQuantity={vi.fn()} onRemove={vi.fn()} />
      </ul>,
    );

    expect(screen.getByText('$50.00')).toBeInTheDocument();
  });

  it('removes the product when remove button is clicked', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();

    render(
      <ul>
        <CartItemRow item={cartItem} onUpdateQuantity={vi.fn()} onRemove={onRemove} />
      </ul>,
    );

    await user.click(screen.getByRole('button', { name: 'Remove Test product from cart' }));

    expect(onRemove).toHaveBeenCalledWith(1);
  });
});

describe('updates product quantity', () => {
  it('updates product quantity', async () => {
    const user = userEvent.setup();
    const onUpdateQuantity = vi.fn();

    render(
      <ul>
        <CartItemRow item={cartItem} onUpdateQuantity={onUpdateQuantity} onRemove={vi.fn()} />
      </ul>,
    );

    await user.click(screen.getByRole('button', { name: 'Increase quantity' }));

    expect(onUpdateQuantity).toHaveBeenCalledWith(1, 3);
  });
});
