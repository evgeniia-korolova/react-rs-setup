import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from '../../../entities/cart/model/cart.store';
import { CartWidget } from './CartWidget';

describe('CartWidget', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it('renders cart button in closed state', () => {
    render(<CartWidget />);

    expect(screen.getByRole('button', { name: 'Open shopping cart' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    expect(screen.queryByRole('region', { name: 'Shopping cart' })).not.toBeInTheDocument();
  });

  it('opens cart panel when cart button is clicked', async () => {
    const user = userEvent.setup();

    render(<CartWidget />);

    await user.click(screen.getByRole('button', { name: 'Open shopping cart' }));

    expect(screen.getByRole('region', { name: 'Shopping cart' })).toBeInTheDocument();
  });

  it('closes cart panel when close button is clicked', async () => {
    const user = userEvent.setup();

    render(<CartWidget />);

    await user.click(screen.getByRole('button', { name: 'Open shopping cart' }));
    await user.click(screen.getByRole('button', { name: 'Close cart' }));

    expect(screen.queryByRole('region', { name: 'Shopping cart' })).not.toBeInTheDocument();
  });
});
