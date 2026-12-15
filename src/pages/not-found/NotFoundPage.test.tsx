import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NotFoundPage } from './NotFoundPage';

const rootRoute = createRootRoute({
  component: NotFoundPage,
});

const router = createRouter({
  routeTree: rootRoute,
  history: createMemoryHistory({
    initialEntries: ['/'],
  }),
});

describe('NotFoundPage', () => {
  it('renders the 404 page with a link to the home page', async () => {
    await router.load();
    render(<RouterProvider router={router} />);

    expect(screen.getByRole('heading', { name: '404 — Page Not Found' })).toBeInTheDocument();

    expect(
      screen.getByText("The page you're looking for doesn't exist or may have been moved."),
    ).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/');
  });
});
