import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import HomePage from './HomePage';
import { mapRepositoriesResponse } from '../../entities/repository/mappers/repositories-response-mapper';
import { validRepositoriesResponse } from '../../entities/repository/validators/repositories-response.fixture';
import { useRepositorySearchParams } from './hooks/use-repository-search-params/use-repository-search-params';
import { useDebounce } from '../../shared/lib/use-debounce';
import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { searchRepositories } from '../../entities/repository/api/search-repositories';

const repositories = mapRepositoriesResponse(validRepositoriesResponse);

vi.mock('../../shared/lib/use-debounce.ts', () => ({
  useDebounce: vi.fn(),
}));

vi.mock('./hooks/use-repository-search-params/use-repository-search-params', () => ({
  useRepositorySearchParams: vi.fn(),
}));

vi.mock('../../entities/repository/api/search-repositories', () => ({
  searchRepositories: vi.fn(),
}));

vi.mock('./ui/search-bar/SearchBar', () => ({
  SearchBar: () => <div data-testid="search-bar" />,
}));

vi.mock('./ui/repository-search-results/RepositorySearchResults', () => ({
  RepositorySearchResults: () => <div data-testid="search-results" />,
}));

vi.mock('../../features/repository-pagination/Pagination', () => ({
  Pagination: () => <div data-testid="pagination" />,
}));

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
  };
}

beforeEach(() => {
  vi.mocked(useRepositorySearchParams).mockReturnValue({
    searchTerm: 'react',
    page: 1,
    setSearchTerm: vi.fn(),
    setPage: vi.fn(),
  });
  vi.mocked(useDebounce).mockReturnValue('react');
  vi.mocked(searchRepositories).mockResolvedValue(repositories);
});

afterEach(() => {
  vi.clearAllMocks();
});

describe('HomePage', () => {
  it('renders the search bar, search results, refresh button and pagination', async () => {
    render(<HomePage />, { wrapper: createWrapper() });

    expect(screen.getByTestId('search-bar')).toBeInTheDocument();
    expect(await screen.findByTestId('search-results')).toBeInTheDocument();
    expect(await screen.findByRole('button', { name: 'Refresh' })).toBeInTheDocument();
    expect(await screen.findByTestId('pagination')).toBeInTheDocument();
  });

  it('does not render refresh button before the first search result', () => {
    vi.mocked(useRepositorySearchParams).mockReturnValue({
      searchTerm: '',
      page: 1,
      setSearchTerm: vi.fn(),
      setPage: vi.fn(),
    });
    vi.mocked(useDebounce).mockReturnValue('');

    render(<HomePage />, { wrapper: createWrapper() });

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('does not render refresh button while search is debouncing', () => {
    vi.mocked(useDebounce).mockReturnValue('rea');

    render(<HomePage />, { wrapper: createWrapper() });

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders refresh button when search fails', async () => {
    vi.mocked(searchRepositories).mockRejectedValue(new Error('Request failed'));

    render(<HomePage />, { wrapper: createWrapper() });

    expect(await screen.findByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });
});

describe('HomePage refresh', () => {
  it('fetches repositories again when the refresh button is clicked', async () => {
    render(<HomePage />, { wrapper: createWrapper() });

    const refreshButton = await screen.findByRole('button', { name: 'Refresh' });

    expect(searchRepositories).toHaveBeenCalledTimes(1);

    fireEvent.click(refreshButton);

    await waitFor(() => {
      expect(searchRepositories).toHaveBeenCalledTimes(2);
    });

    expect(searchRepositories).toHaveBeenLastCalledWith('react', 1);
  });
});
