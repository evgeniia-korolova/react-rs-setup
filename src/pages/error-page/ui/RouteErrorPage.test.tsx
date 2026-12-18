import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter, useRevalidator, useRouteError } from 'react-router';
import { RouteErrorPage } from './RouteErrorPage';

vi.mock('react-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-router')>();

  return {
    ...actual,
    useRouteError: vi.fn(),
    useRevalidator: vi.fn(),
  };
});

const revalidateMock = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(useRevalidator).mockReturnValue({
    revalidate: revalidateMock,
    state: 'idle',
  } as ReturnType<typeof useRevalidator>);
});

describe('404 error', () => {
  it('renders the not found message', () => {
    vi.mocked(useRouteError).mockReturnValue({
      status: 404,
      statusText: 'Not Found',
      internal: false,
      data: 'Character not found',
    });

    render(
      <MemoryRouter>
        <RouteErrorPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: '404 — Page Not Found' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/');
  });
});

describe('429 error', () => {
  it('renders the rate limit message', () => {
    vi.mocked(useRouteError).mockReturnValue({
      status: 429,
      statusText: 'Too Many Requests',
      internal: false,
      data: 'Too many requests',
    });

    render(
      <MemoryRouter>
        <RouteErrorPage />
      </MemoryRouter>,
    );

    expect(screen.getByText('Too many requests. Please try again later.')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Try Again' })).toBeInTheDocument();
  });
});

describe('unexpected errors', () => {
  it('renders the generic error message', () => {
    vi.mocked(useRouteError).mockReturnValue(new Error('Network error'));

    render(<RouteErrorPage />);

    expect(screen.getByText('Something went wrong. Please try again.')).toBeInTheDocument();
  });

  it('revalidates the route when retry is clicked', () => {
    vi.mocked(useRouteError).mockReturnValue(new Error('Network error'));

    render(<RouteErrorPage />);

    fireEvent.click(screen.getByRole('button', { name: 'Try Again' }));

    expect(revalidateMock).toHaveBeenCalledOnce();
  });
});
