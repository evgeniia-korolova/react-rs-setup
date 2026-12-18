import { render, screen } from '@testing-library/react';
import { createMemoryRouter, Outlet, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { useLocation } from 'react-router';
import type { Character } from '../../entities/character/model/types/character';
import { CharacterDetails } from './CharacterDetails';
import styles from './CharacterDetails.module.css';
import { CharacterDetailsPlaceholder } from '../CharacterDetailsPlaceholder/CharacterDetailsPlaceholder';

const character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: 'https://example.com/origin' },
  location: {
    name: 'Citadel of Ricks',
    url: 'https://example.com/location',
  },
  image: 'https://example.com/rick.png',
  episodes: ['episode-1', 'episode-2', 'episode-3'],
} satisfies Character;

function TestLayout() {
  const location = useLocation();

  return (
    <>
      <output>{`${location.pathname}${location.search}`}</output>
      <Outlet />
    </>
  );
}

function renderCharacterDetails(data: Character = character) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <TestLayout />,
        children: [
          {
            index: true,
            element: <CharacterDetailsPlaceholder />,
          },
          {
            path: 'characters/:characterId',
            loader: () => data,
            element: <CharacterDetails />,
          },
        ],
      },
    ],
    { initialEntries: ['/characters/1?page=2&search=rick'] },
  );

  return render(<RouterProvider router={router} />);
}

describe('CharacterDetails', () => {
  it('renders character information', async () => {
    renderCharacterDetails();

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toHaveAttribute(
      'src',
      character.image,
    );
    expect(screen.getByText('Alive · Human')).toBeInTheDocument();
    expect(screen.getByText('Gender: Male')).toBeInTheDocument();
    expect(screen.getByText('Origin: Earth')).toBeInTheDocument();
    expect(screen.getByText('Last known location: Citadel of Ricks')).toBeInTheDocument();
    expect(screen.getByText('Episodes: 3')).toBeInTheDocument();
  });

  it.each([
    ['Alive', 'alive'],
    ['Dead', 'dead'],
    ['unknown', 'unknown'],
  ] as const)('renders the correct status indicator for %s', async (status, modifier) => {
    renderCharacterDetails({ ...character, status });

    expect(await screen.findByText(`${status} · Human`)).toBeInTheDocument();
    expect(document.querySelector('[aria-hidden="true"]')).toHaveClass(
      styles[`character-details__status-indicator--${modifier}`],
    );
  });

  it('closes character details and preserves search parameters', async () => {
    const user = userEvent.setup();

    renderCharacterDetails();

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close character details' }));

    expect(await screen.findByText('Select a character to view details')).toBeInTheDocument();
    expect(screen.getByText('/?page=2&search=rick')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Rick Sanchez' })).not.toBeInTheDocument();
  });
});
