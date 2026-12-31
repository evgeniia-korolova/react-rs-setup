import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import type { Repository } from '../../model/repository';
import { RepositoryCard } from './RepositoryCard';

const repository = {
  id: 1,
  name: 'hello-world',
  fullName: 'octocat/hello-world',
  description: 'My first repository',
  htmlUrl: 'https://github.com/octocat/hello-world',
  owner: {
    id: 2,
    login: 'octocat',
    avatarUrl: 'https://github.com/octocat.png',
    htmlUrl: 'https://github.com/octocat',
    type: 'User',
  },
  language: 'TypeScript',
  stargazersCount: 120,
  forksCount: 30,
  openIssuesCount: 5,
  watchersCount: 10,
  topics: ['typescript', 'react'],
  createdAt: '2025-01-01T00:00:00Z',
  updatedAt: '2025-02-01T00:00:00Z',
  visibility: 'public',
} satisfies Repository;

describe('RepositoryCard', () => {
  it('renders repository name and description', () => {
    render(
      <MemoryRouter>
        <RepositoryCard repository={repository} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'hello-world' })).toBeInTheDocument();
    expect(screen.getByText('My first repository')).toBeInTheDocument();
  });

  it('renders repository statistics', () => {
    render(
      <MemoryRouter>
        <RepositoryCard repository={repository} />
      </MemoryRouter>,
    );

    const statistics = screen.getByRole('list', {
      name: 'Repository statistics',
    });

    expect(within(statistics).getByText('Stars: 120')).toBeInTheDocument();
    expect(within(statistics).getByText('Forks: 30')).toBeInTheDocument();
    expect(within(statistics).getByText('Language: TypeScript')).toBeInTheDocument();
  });

  it('renders a link to the repository details page', () => {
    render(
      <MemoryRouter>
        <RepositoryCard repository={repository} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'View details' })).toHaveAttribute(
      'href',
      '/repositories/octocat/hello-world',
    );
  });
});
