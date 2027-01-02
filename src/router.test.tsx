import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { createTestRouter } from './router';

vi.mock('./pages/home/HomePage', () => ({
  default: () => <h1>Home page</h1>,
}));

vi.mock('./pages/repository-details/RepositoryDetailsPage', () => ({
  default: () => <h1>Repository details</h1>,
}));

vi.mock('./pages/not-found/NotFoundPage', () => ({
  NotFoundPage: () => <h1>Not found</h1>,
}));

describe('App router', () => {
  it('renders the home page at the root path', () => {
    render(<App router={createTestRouter(['/'])} />);

    expect(screen.getByRole('heading', { name: 'Home page' })).toBeInTheDocument();
  });

  it('renders repository details for a repository path', () => {
    render(<App router={createTestRouter(['/repositories/facebook/react'])} />);

    expect(screen.getByRole('heading', { name: 'Repository details' })).toBeInTheDocument();
  });

  it('renders the not found page for an unknown path', () => {
    render(<App router={createTestRouter(['/unknown-path'])} />);

    expect(screen.getByRole('heading', { name: 'Not found' })).toBeInTheDocument();
  });
});
