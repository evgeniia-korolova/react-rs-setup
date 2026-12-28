import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import RouteErrorPage from './RouteErrorPage';
import userEvent from '@testing-library/user-event';

function renderError(error: unknown) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        loader: () => {
          throw error;
        },
        Component: () => <h1>Catalog</h1>,
        ErrorBoundary: RouteErrorPage,
      },
    ],
    { initialEntries: ['/'] },
  );

  return render(<RouterProvider router={router} />);
}

describe('RouteErrorPage', () => {
  it('renders not found message for 404 errors', async () => {
    renderError(
      new Response('Not Found', {
        status: 404,
        statusText: 'Not Found',
      }),
    );

    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();

    expect(screen.getByText('The page you are looking for does not exist.')).toBeInTheDocument();

    expect(screen.queryByRole('button', { name: /try again/iu })).not.toBeInTheDocument();

    expect(screen.getByRole('link', { name: /back to catalog/iu })).toHaveAttribute('href', '/');
  });

  it('renders status and retry button for HTTP errors', async () => {
    renderError(
      new Response('Server Error', {
        status: 500,
        statusText: 'Internal Server Error',
      }),
    );

    expect(
      await screen.findByRole('heading', { name: 'Something went wrong' }),
    ).toBeInTheDocument();

    expect(screen.getByText('The request failed with status 500.')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /try again/iu })).toBeInTheDocument();
  });

  it('renders generic message for JavaScript errors', async () => {
    renderError(new Error('Unexpected failure'));

    expect(
      await screen.findByRole('heading', { name: 'Something went wrong' }),
    ).toBeInTheDocument();

    expect(screen.getByText('An unexpected error occurred. Please try again.')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: /try again/iu })).toBeInTheDocument();

    expect(screen.queryByText('Unexpected failure')).not.toBeInTheDocument();
  });
});

describe('RouteErrorPage retry', () => {
  it('retries loading and renders the route after success', async () => {
    const user = userEvent.setup();

    const loader = vi
      .fn()
      .mockRejectedValueOnce(new Response('Server Error', { status: 500 }))
      .mockResolvedValueOnce(null);

    const router = createMemoryRouter(
      [
        {
          path: '/',
          loader,
          Component: () => <h1>Catalog</h1>,
          ErrorBoundary: RouteErrorPage,
        },
      ],
      { initialEntries: ['/'] },
    );

    render(<RouterProvider router={router} />);

    await user.click(await screen.findByRole('button', { name: /try again/iu }));

    expect(await screen.findByRole('heading', { name: 'Catalog' })).toBeInTheDocument();

    expect(loader).toHaveBeenCalledTimes(2);
  });
});
