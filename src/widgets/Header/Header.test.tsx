import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import Header from './Header';
import { ThemeProvider } from '../../providers/theme/ThemeProvider';

function renderHeader(initialEntry = '/') {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Header />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe('Header', () => {
  it('renders the logo and action buttons', () => {
    renderHeader();

    expect(screen.getByText(/mini shop/iu)).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /open shopping cart/iu })).toBeInTheDocument();
  });

  it('renders the logo as text on the home page', () => {
    renderHeader('/');

    expect(screen.getByText(/mini shop/iu).tagName).toBe('SPAN');
    expect(screen.queryByRole('link', { name: /mini shop/iu })).not.toBeInTheDocument();
  });

  it('renders the logo as a link on the product page', () => {
    renderHeader('/products/1');

    expect(screen.getByRole('link', { name: /mini shop/iu })).toHaveAttribute('href', '/');
  });
});
