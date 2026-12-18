import { act, render, screen } from '@testing-library/react';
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

function createLoadingRouter(path: string, setResolver: (resolve: () => void) => void) {
  return createMemoryRouter(
    [
      {
        path: '/',
        element: <HomePage characterListData={characterListData} />,
        children: [
          { index: true, element: <div data-testid="details-outlet" /> },
          {
            path,
            loader: () =>
              new Promise<void>((resolve) => {
                setResolver(resolve);
              }),
            element: <div data-testid="loaded-route" />,
          },
        ],
      },
    ],
    { initialEntries: ['/?page=1'] },
  );
}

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

describe('HomePage loading state', () => {
  it('renders the loader while character details are loading', async () => {
    let resolveLoader: (() => void) | undefined;
    let navigationPromise: Promise<void> = Promise.resolve();

    const router = createLoadingRouter('characters/:characterId', (resolve) => {
      resolveLoader = resolve;
    });

    render(<RouterProvider router={router} />);

    act(() => {
      navigationPromise = router.navigate('/characters/1?page=1');
    });

    expect(document.querySelector('.loader--small')).toBeInTheDocument();

    await act(async () => {
      resolveLoader?.();
      await navigationPromise;
    });

    expect(await screen.findByTestId('loaded-route')).toBeInTheDocument();
    expect(document.querySelector('.loader--small')).not.toBeInTheDocument();
  });

  it('does not render the loader when navigating to a non-character route', async () => {
    let resolveLoader: (() => void) | undefined;
    let navigationPromise: Promise<void> = Promise.resolve();

    const router = createLoadingRouter('about', (resolve) => {
      resolveLoader = resolve;
    });

    render(<RouterProvider router={router} />);

    act(() => {
      navigationPromise = router.navigate('/about');
    });

    expect(document.querySelector('.loader--small')).not.toBeInTheDocument();

    await act(async () => {
      resolveLoader?.();
      await navigationPromise;
    });

    expect(await screen.findByTestId('loaded-route')).toBeInTheDocument();
  });
});
