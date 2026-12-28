import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { QuantityInput } from './QuantityInput';

describe('QuantityInput', () => {
  it('renders the current quantity', () => {
    render(<QuantityInput quantity={3} onUpdateQuantity={vi.fn()} />);

    expect(screen.getByRole('textbox', { name: 'Product quantity' })).toHaveValue('3');
  });

  it('updates quantity when a valid value is entered', async () => {
    const user = userEvent.setup();
    const onUpdateQuantity = vi.fn();

    render(<QuantityInput quantity={3} onUpdateQuantity={onUpdateQuantity} />);

    const input = screen.getByRole('textbox', { name: 'Product quantity' });

    await user.clear(input);
    await user.type(input, '5');

    expect(onUpdateQuantity).toHaveBeenCalledWith(5);
  });

  it('does not update quantity when the input is empty', async () => {
    const user = userEvent.setup();
    const onUpdateQuantity = vi.fn();

    render(<QuantityInput quantity={3} onUpdateQuantity={onUpdateQuantity} />);

    const input = screen.getByRole('textbox', { name: 'Product quantity' });

    await user.clear(input);

    expect(onUpdateQuantity).not.toHaveBeenCalled();
    expect(input).toHaveValue('');
  });

  it('restores the current quantity after blur', async () => {
    const user = userEvent.setup();

    render(<QuantityInput quantity={3} onUpdateQuantity={vi.fn()} />);

    const input = screen.getByRole('textbox', { name: 'Product quantity' });

    await user.clear(input);
    await user.tab();

    expect(input).toHaveValue('3');
  });
});

describe('input validation', () => {
  it('ignores non-numeric characters', async () => {
    const user = userEvent.setup();
    const onUpdateQuantity = vi.fn();

    render(<QuantityInput quantity={3} onUpdateQuantity={onUpdateQuantity} />);

    const input = screen.getByRole('textbox', { name: 'Product quantity' });

    await user.type(input, 'a');

    expect(input).toHaveValue('3');
    expect(onUpdateQuantity).not.toHaveBeenCalled();
  });
});
