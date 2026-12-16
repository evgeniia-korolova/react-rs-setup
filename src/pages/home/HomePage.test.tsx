import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { HomePage } from './HomePage';
import type { CharactersList } from '../../entities/character-list/model/types/characters-list';

vi.mock('react-router', () => ({
  Outlet: () => <div data-testid="details-outlet" />,
}));

const characterList = {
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
      type: null,
      gender: 'Male',
      origin: { name: 'Earth', url: '' },
      location: { name: 'Earth', url: '' },
      image: 'https://example.com/rick.jpg',
      episodes: [],
    },
  ],
} satisfies CharactersList;

describe('HomePage', () => {
  it('renders the character list and details outlet', () => {
    render(<HomePage characterListData={characterList} />);

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByTestId('details-outlet')).toBeInTheDocument();
  });
});
