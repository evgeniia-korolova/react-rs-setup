import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import Header from './Header';
import { ThemeProvider } from '../../providers/theme/ThemeProvider';

describe('Header', () => {
  it('renders the logo as text on the home page', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <ThemeProvider>
          <Header />
        </ThemeProvider>
      </MemoryRouter>,
    );

    expect(screen.getByText('GitHub Explorer')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'GitHub Explorer' })).not.toBeInTheDocument();
  });

  it('renders the logo as a link on other pages', () => {
    render(
      <MemoryRouter initialEntries={['/repositories/facebook/react']}>
        <ThemeProvider>
          <Header />
        </ThemeProvider>
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'GitHub Explorer' })).toHaveAttribute('href', '/');
  });

  it('renders the theme toggle', () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <Header />
        </ThemeProvider>
      </MemoryRouter>,
    );

    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});
