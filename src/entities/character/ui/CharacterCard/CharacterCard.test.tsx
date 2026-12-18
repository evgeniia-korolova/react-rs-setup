import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router';
import { CharacterCard } from './CharacterCard';
import type { Character } from '../../model/types/character';

const character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: null,
  gender: 'Male',
  origin: { name: 'Earth', url: 'https://example.com/origin' },
  location: { name: 'Earth', url: 'https://example.com/location' },
  image: 'https://example.com/rick.jpg',
  episodes: [],
} satisfies Character;

describe('CharacterCard', () => {
  it('renders character information', () => {
    render(
      <MemoryRouter>
        <CharacterCard character={character} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByText('Alive')).toBeInTheDocument();
    expect(screen.getByText('Human')).toBeInTheDocument();
    expect(screen.getByText('Male')).toBeInTheDocument();
  });

  it('renders character image with accessible alt text', () => {
    render(
      <MemoryRouter>
        <CharacterCard character={character} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toHaveAttribute(
      'src',
      character.image,
    );
  });
});
