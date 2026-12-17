import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HomePage } from './HomePage';
import type { CharactersList } from '../../entities/character-list/model/types/characters-list';
import { createMemoryRouter, RouterProvider } from 'react-router';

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
    const router = createMemoryRouter(
      [
        {
          path: '/',
          element: <HomePage characterListData={characterListData} />,
          children: [{ index: true, element: <div data-testid="details-outlet" /> }],
        },
      ],
      { initialEntries: ['/?page=1'] },
    );

    render(<RouterProvider router={router} />);

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByTestId('details-outlet')).toBeInTheDocument();
  });
});

describe('HomePage pagination defaults', () => {
  it('uses page 1 when the page query parameter is missing', () => {
    const router = createMemoryRouter(
      [
        {
          path: '/',
          element: <HomePage characterListData={characterListData} />,
          children: [{ index: true, element: <div data-testid="details-outlet" /> }],
        },
      ],
      { initialEntries: ['/'] },
    );

    render(<RouterProvider router={router} />);

    expect(screen.getByText('1 of 1')).toBeInTheDocument();
  });
});
