import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router';
import { describe, expect, it } from 'vitest';
import CharacterPagination from './CharacterPagination';

function LocationDisplay() {
  const location = useLocation();

  return <output data-testid="location">{location.search}</output>;
}

describe('CharacterPagination', () => {
  it('renders the current page and total pages', () => {
    render(
      <MemoryRouter>
        <CharacterPagination currentPage={3} totalPages={42} />
      </MemoryRouter>,
    );

    expect(screen.getByText('3 of 42')).toBeInTheDocument();
  });

  it('disables Previous on the first page', () => {
    render(
      <MemoryRouter>
        <CharacterPagination currentPage={1} totalPages={42} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled();
  });

  it('disables Next on the last page', () => {
    render(
      <MemoryRouter>
        <CharacterPagination currentPage={42} totalPages={42} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('button', { name: 'Previous' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });
});

describe('CharacterPagination navigation', () => {
  it('navigates to the next page and preserves search params', () => {
    render(
      <MemoryRouter initialEntries={['/?page=2&search=rick']}>
        <CharacterPagination currentPage={2} totalPages={42} />
        <LocationDisplay />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByTestId('location')).toHaveTextContent('?page=3&search=rick');
  });

  it('navigates to the previous page and preserves search params', () => {
    render(
      <MemoryRouter initialEntries={['/?page=2&search=rick']}>
        <CharacterPagination currentPage={2} totalPages={42} />
        <LocationDisplay />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));

    expect(screen.getByTestId('location')).toHaveTextContent('?page=1&search=rick');
  });
});
