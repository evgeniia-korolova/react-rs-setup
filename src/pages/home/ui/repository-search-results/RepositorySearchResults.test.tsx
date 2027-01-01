import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { validRepositoriesResponse } from '../../../../entities/repository/validators/repositories-response.fixture';
import type { RepositoriesResponse } from '../../../../entities/repository/model/repositories-response';
import { RepositorySearchResults } from './RepositorySearchResults';
import { mapRepositoriesResponse } from '../../../../entities/repository/mappers/repositories-response-mapper';

const repositories = mapRepositoriesResponse(validRepositoriesResponse);

function renderResults(
  props: {
    searchTerm?: string;
    repositories?: RepositoriesResponse;
    isLoading?: boolean;
    isError?: boolean;
    error?: unknown;
    isPaused?: boolean;
  } = {},
) {
  return render(
    <MemoryRouter>
      <RepositorySearchResults
        searchTerm={props.searchTerm ?? ''}
        repositories={props.repositories}
        isLoading={props.isLoading ?? false}
        isError={props.isError ?? false}
        error={props.error}
        isPaused={props.isPaused ?? false}
      />
    </MemoryRouter>,
  );
}

describe('RepositorySearchResults - search states', () => {
  it('renders the initial message when the search term is empty', () => {
    renderResults();

    expect(screen.getByText('Search GitHub repositories')).toBeInTheDocument();
    expect(
      screen.getByText('Enter a repository name to explore projects on GitHub.'),
    ).toBeInTheDocument();
  });

  it('renders the loading message', () => {
    renderResults({ searchTerm: 'react', isLoading: true });

    expect(screen.getByLabelText('Loading')).toBeInTheDocument();
  });

  it('renders the error message', () => {
    renderResults({
      searchTerm: 'react',
      isError: true,
      error: new Error('GitHub API error'),
    });

    expect(screen.getByRole('alert')).toHaveTextContent('GitHub API error');
  });

  it('renders a fallback for an unknown error', () => {
    renderResults({
      searchTerm: 'react',
      isError: true,
      error: 'Unexpected error',
    });

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
  });
});

describe('RepositorySearchResults - results', () => {
  it('renders a message when no repositories are found', () => {
    const emptyResponse = { ...repositories, totalCount: 0, items: [] };

    renderResults({ searchTerm: 'react', repositories: emptyResponse });

    expect(screen.getByText('No repositories found.')).toBeInTheDocument();
  });

  it('renders the result count and repository list', () => {
    renderResults({ searchTerm: 'react', repositories });

    expect(screen.getByText('Found repositories: 1')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'react' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View details' })).toHaveAttribute(
      'href',
      '/repositories/facebook/react',
    );
  });

  it('renders nothing when repositories are undefined', () => {
    renderResults({ searchTerm: 'react' });

    expect(screen.queryByText('Loading repositories...')).not.toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
