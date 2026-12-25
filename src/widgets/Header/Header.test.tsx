import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import Header from './Header';
import styles from './Header.module.css';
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
  it('renders the logo, navigation and action buttons', () => {
    renderHeader();

    expect(screen.getByRole('link', { name: /mini shop/iu })).toHaveAttribute('href', '/');

    expect(screen.getByRole('navigation', { name: /main navigation/iu })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /catalog/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /about/iu })).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /open shopping cart/iu })).toBeInTheDocument();
  });

  it('marks Catalog as active on the home page', () => {
    renderHeader('/');

    expect(screen.getByRole('link', { name: /catalog/iu })).toHaveClass(styles.active);
  });

  it('marks About as active on the About page', () => {
    renderHeader('/about');

    expect(screen.getByRole('link', { name: /about/iu })).toHaveClass(styles.active);
  });
});
