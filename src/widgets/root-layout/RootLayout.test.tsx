import { act, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { RootLayout } from './RootLayout';
import styles from './RootLayout.module.css';

function renderRootLayout(initialEntry: string) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <RootLayout />,
        children: [
          { index: true, element: <div /> },
          { path: 'about', element: <div /> },
        ],
      },
    ],
    { initialEntries: [initialEntry] },
  );

  return render(<RouterProvider router={router} />);
}

describe('RootLayout', () => {
  it('marks Home as active on the home page', () => {
    renderRootLayout('/');

    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass(styles.active);
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveClass(styles.active);
  });

  it('marks About as active on the about page', () => {
    renderRootLayout('/about');

    expect(screen.getByRole('link', { name: 'About' })).toHaveClass(styles.active);
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveClass(styles.active);
  });
});

describe('RootLayout loading state', () => {
  it('renders the loader while navigation is loading', async () => {
    let resolveLoader: (() => void) | undefined;
    let navigationPromise: Promise<void> = Promise.resolve();

    const router = createMemoryRouter(
      [
        {
          path: '/',
          element: <RootLayout />,
          children: [
            { index: true, element: <div /> },
            {
              path: 'about',
              loader: () =>
                new Promise<void>((resolve) => {
                  resolveLoader = resolve;
                }),
              element: <div />,
            },
          ],
        },
      ],
      { initialEntries: ['/'] },
    );

    render(<RouterProvider router={router} />);

    act(() => {
      navigationPromise = router.navigate('/about');
    });

    expect(resolveLoader).toBeDefined();
    expect(document.querySelector('.loader--small')).toBeInTheDocument();

    await act(async () => {
      resolveLoader?.();
      await navigationPromise;
    });

    expect(document.querySelector('.loader--small')).not.toBeInTheDocument();
  });
});
