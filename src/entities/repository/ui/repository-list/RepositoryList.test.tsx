import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import type { Repository } from '../../model/repository';
import { RepositoryList } from './RepositoryList';

const repositories = [
  {
    id: 1,
    name: 'hello-world',
    fullName: 'octocat/hello-world',
    description: 'My first repository',
    htmlUrl: 'https://github.com/octocat/hello-world',
    owner: {
      id: 2,
      login: 'octocat',
      avatarUrl: 'https://example.com/avatar.png',
      htmlUrl: 'https://github.com/octocat',
      type: 'User',
    },
    language: 'TypeScript',
    stargazersCount: 100,
    forksCount: 20,
    openIssuesCount: 5,
    watchersCount: 10,
    topics: ['react'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z',
    visibility: 'public',
  },
  {
    id: 3,
    name: 'another-project',
    fullName: 'octocat/another-project',
    description: 'Another project',
    htmlUrl: 'https://github.com/octocat/another-project',
    owner: {
      id: 2,
      login: 'octocat',
      avatarUrl: 'https://example.com/avatar.png',
      htmlUrl: 'https://github.com/octocat',
      type: 'User',
    },
    language: 'JavaScript',
    stargazersCount: 50,
    forksCount: 10,
    openIssuesCount: 2,
    watchersCount: 5,
    topics: ['javascript'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z',
    visibility: 'public',
  },
] satisfies Repository[];

describe('RepositoryList', () => {
  it('renders a card for each repository', () => {
    render(
      <MemoryRouter>
        <RepositoryList repositories={repositories} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'hello-world' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'another-project' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'View details' })).toHaveLength(repositories.length);
  });

  it('renders an empty list when there are no repositories', () => {
    render(
      <MemoryRouter>
        <RepositoryList repositories={[]} />
      </MemoryRouter>,
    );

    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
