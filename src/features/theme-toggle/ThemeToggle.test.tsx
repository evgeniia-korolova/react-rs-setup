import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from '../../providers/theme/ThemeProvider';
import { ThemeToggle } from './ThemeToggle';

function renderThemeToggle() {
  return render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );
}

describe('ThemeToggle', () => {
  it('renders moon icon and offers dark theme initially', () => {
    renderThemeToggle();

    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toHaveTextContent('☾');

    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('switches to dark theme when clicked', async () => {
    const user = userEvent.setup();

    renderThemeToggle();

    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));

    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toHaveTextContent('☀');

    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
});
