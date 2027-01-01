import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RefreshButton } from './RefreshButton';

describe('RefreshButton', () => {
  it('renders the button with the provided label', () => {
    render(<RefreshButton onRefresh={vi.fn()} isRefreshing={false} label="Refresh" />);

    expect(screen.getByRole('button', { name: 'Refresh' })).toBeInTheDocument();
  });

  it('calls onRefresh when clicked', () => {
    const onRefresh = vi.fn();

    render(<RefreshButton onRefresh={onRefresh} isRefreshing={false} label="Refresh" />);

    fireEvent.click(screen.getByRole('button', { name: 'Refresh' }));

    expect(onRefresh).toHaveBeenCalledOnce();
  });

  it('disables the button while refreshing', () => {
    render(<RefreshButton onRefresh={vi.fn()} isRefreshing label="Try again" />);

    const button = screen.getByRole('button', { name: 'Try again' });

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });

  it('enables the button when not refreshing', () => {
    render(<RefreshButton onRefresh={vi.fn()} isRefreshing={false} label="Refresh" />);

    const button = screen.getByRole('button', { name: 'Refresh' });

    expect(button).toBeEnabled();
    expect(button).toHaveAttribute('aria-busy', 'false');
  });
});
