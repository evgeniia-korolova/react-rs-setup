import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HomePage } from './HomePage';
import type { CharactersList } from '../../entities/character-list/model/types/characters-list';
import { MemoryRouter, Route, Routes } from 'react-router';

const characterListData = {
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
    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<HomePage characterListData={characterListData} />}>
            <Route index element={<div data-testid="details-outlet" />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByTestId('details-outlet')).toBeInTheDocument();
  });
});

describe('HomePage pagination defaults', () => {
  it('uses page 1 when the page query parameter is missing', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<HomePage characterListData={characterListData} />}>
            <Route index element={<div />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('1 of 1')).toBeInTheDocument();
  });
});
