import { fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import RouteErrorPage from './RouteErrorPage';

function renderRouteError(error: unknown) {
  const router = createMemoryRouter([
    {
      path: '/',
      loader: () => {
        throw error;
      },
      errorElement: <RouteErrorPage />,
    },
  ]);

  render(<RouterProvider router={router} />);

  return router;
}

describe('RouteErrorPage', () => {
  it('renders the not found message for a 404 error', async () => {
    renderRouteError(new Response(null, { status: 404 }));

    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByText('The page you are looking for does not exist.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Try again' })).not.toBeInTheDocument();
  });

  it('renders the status message for a 500 error', async () => {
    renderRouteError(new Response(null, { status: 500 }));

    expect(await screen.findByText('The request failed with status 500.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });

  it('renders the status message for another HTTP error', async () => {
    renderRouteError(new Response(null, { status: 403 }));

    expect(await screen.findByText('The request failed with status 403.')).toBeInTheDocument();
  });

  it('renders a generic message for an unexpected error', async () => {
    renderRouteError(new Error('Unexpected failure'));

    expect(
      await screen.findByText('An unexpected error occurred. Please try again.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });

  it('revalidates the route when the retry button is clicked', async () => {
    const router = renderRouteError(new Error('Unexpected failure'));
    const revalidate = vi.spyOn(router, 'revalidate');

    fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));

    expect(revalidate).toHaveBeenCalledOnce();
  });
});
