import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router';
import type { Character } from '../../entities/character/model/types/character';
import CharacterList from './CharacterList';

const character = {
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
} satisfies Character;

describe('CharacterList', () => {
  it('renders character cards', () => {
    render(
      <MemoryRouter>
        <CharacterList characters={[character]} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
  });

  it('renders an empty list', () => {
    const { container } = render(<CharacterList characters={[]} />);

    expect(container.querySelectorAll('article')).toHaveLength(0);
  });
});
