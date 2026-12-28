import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CartQuantityControl } from './CartQuantityControl';

describe('CartQuantityControl', () => {
  it('renders the current quantity', () => {
    render(<CartQuantityControl quantity={2} onUpdateQuantity={vi.fn()} />);

    expect(screen.getByRole('textbox', { name: 'Product quantity' })).toHaveValue('2');
  });

  it('increases quantity when plus is clicked', async () => {
    const user = userEvent.setup();
    const onUpdateQuantity = vi.fn();

    render(<CartQuantityControl quantity={2} onUpdateQuantity={onUpdateQuantity} />);

    await user.click(screen.getByRole('button', { name: 'Increase quantity' }));

    expect(onUpdateQuantity).toHaveBeenCalledWith(3);
  });

  it('decreases quantity when minus is clicked', async () => {
    const user = userEvent.setup();
    const onUpdateQuantity = vi.fn();

    render(<CartQuantityControl quantity={2} onUpdateQuantity={onUpdateQuantity} />);

    await user.click(screen.getByRole('button', { name: 'Decrease quantity' }));

    expect(onUpdateQuantity).toHaveBeenCalledWith(1);
  });

  it('disables decrease button when quantity is one', () => {
    render(<CartQuantityControl quantity={1} onUpdateQuantity={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled();
  });
});
