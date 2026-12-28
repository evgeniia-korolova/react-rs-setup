import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { CartItem } from '../../../entities/cart/model/cart-item';
import { CartPanel } from './CartPanel';

const cartItems: CartItem[] = [
  {
    product: {
      id: 1,
      title: 'Test product',
      price: 25,
      description: 'Test description',
      category: 'electronics',
      imageUrl: '/test-image.jpg',
      rating: { rate: 4.5, count: 10 },
    },
    quantity: 2,
  },
];

describe('CartPanel', () => {
  it('renders cart items', () => {
    render(
      <CartPanel
        items={cartItems}
        onClose={vi.fn()}
        onUpdateQuantity={vi.fn()}
        onRemove={vi.fn()}
        isOpen={true}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Shopping cart' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Test product' })).toBeInTheDocument();
  });

  it('renders empty cart message', () => {
    render(
      <CartPanel
        items={[]}
        onClose={vi.fn()}
        onUpdateQuantity={vi.fn()}
        onRemove={vi.fn()}
        isOpen={true}
      />,
    );

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <CartPanel
        items={cartItems}
        onClose={onClose}
        onUpdateQuantity={vi.fn()}
        onRemove={vi.fn()}
        isOpen={true}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Close cart' }));

    expect(onClose).toHaveBeenCalledOnce();
  });
});
