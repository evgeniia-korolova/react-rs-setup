import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RouterProvider } from 'react-router';
import { createTestRouter } from './router';

vi.mock('./entities/character-list/api/get-characters', () => ({
  getCharacters: vi.fn().mockResolvedValue({
    count: 1,
    pages: 1,
    next: null,
    prev: null,
    characters: [
      {
        id: 1,
        name: 'Rick Sanchez',
        status: 'Alive',
        species: 'Human',
        type: '',
        gender: 'Male',
        origin: { name: 'Earth', url: '' },
        location: { name: 'Earth', url: '' },
        image: 'https://example.com/rick.jpg',
        episodes: [],
      },
    ],
  }),
}));

describe('App routes', () => {
  it('renders the home page with characters and navigation', async () => {
    const router = createTestRouter();

    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
  });
});
