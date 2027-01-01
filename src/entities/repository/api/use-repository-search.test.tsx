import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { searchRepositories } from './search-repositories';
import { useRepositorySearch } from './use-repository-search';
import { env } from '../../../shared/config/env';

vi.mock('./search-repositories', () => ({
  searchRepositories: vi.fn(),
}));

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        staleTime: env.queryCacheTTL,
        gcTime: env.queryGcTime,
      },
    },
  });

  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
  };
}

afterEach(() => {
  vi.clearAllMocks();
});

describe('useRepositorySearch', () => {
  it('fetches repositories with the provided query and page', async () => {
    const mockResponse = {
      totalCount: 1,
      incompleteResults: false,
      items: [],
    };

    vi.mocked(searchRepositories).mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useRepositorySearch('react', 2), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(searchRepositories).toHaveBeenCalledWith('react', 2);
    expect(result.current.data).toEqual(mockResponse);
  });
});

describe('Query normalization', () => {
  it('does not fetch repositories when the query is empty', () => {
    renderHook(() => useRepositorySearch('', 1), {
      wrapper: createWrapper(),
    });

    expect(searchRepositories).not.toHaveBeenCalled();
  });

  it('trims the query before fetching repositories', async () => {
    vi.mocked(searchRepositories).mockResolvedValue({
      totalCount: 0,
      incompleteResults: false,
      items: [],
    });

    const { result } = renderHook(() => useRepositorySearch('  react  ', 1), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(searchRepositories).toHaveBeenCalledWith('react', 1);
  });
});

describe('Query changes', () => {
  it('fetches repositories again when the query or page changes', async () => {
    vi.mocked(searchRepositories).mockResolvedValue({
      totalCount: 0,
      incompleteResults: false,
      items: [],
    });

    const { rerender } = renderHook(({ query, page }) => useRepositorySearch(query, page), {
      initialProps: { query: 'react', page: 1 },
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(searchRepositories).toHaveBeenCalledWith('react', 1);
    });

    rerender({ query: 'typescript', page: 1 });

    await waitFor(() => {
      expect(searchRepositories).toHaveBeenCalledWith('typescript', 1);
    });

    rerender({ query: 'typescript', page: 2 });

    await waitFor(() => {
      expect(searchRepositories).toHaveBeenCalledWith('typescript', 2);
    });
  });
});

describe('Refreshing repositories', () => {
  it('fetches repositories again when the query is refreshed', async () => {
    vi.mocked(searchRepositories).mockResolvedValue({
      totalCount: 0,
      incompleteResults: false,
      items: [],
    });

    const { result } = renderHook(() => useRepositorySearch('react', 1), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(searchRepositories).toHaveBeenCalledTimes(1);
    });

    await result.current.refresh();

    await waitFor(() => {
      expect(searchRepositories).toHaveBeenCalledTimes(2);
    });

    expect(searchRepositories).toHaveBeenLastCalledWith('react', 1);
  });
});

describe('Cache reuse', () => {
  it('reuses cached repositories when returning to a previously loaded query and page', async () => {
    const firstPageResponse = {
      totalCount: 2,
      incompleteResults: false,
      items: [],
    };
    const secondPageResponse = {
      totalCount: 2,
      incompleteResults: false,
      items: [],
    };

    vi.mocked(searchRepositories)
      .mockResolvedValueOnce(firstPageResponse)
      .mockResolvedValueOnce(secondPageResponse);

    const { result, rerender } = renderHook(({ query, page }) => useRepositorySearch(query, page), {
      initialProps: { query: 'react', page: 1 },
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.data).toEqual(firstPageResponse);
    });

    rerender({ query: 'react', page: 2 });

    await waitFor(() => {
      expect(searchRepositories).toHaveBeenCalledTimes(2);
      expect(result.current.data).toEqual(secondPageResponse);
    });

    rerender({ query: 'react', page: 1 });

    await waitFor(() => {
      expect(result.current.data).toEqual(firstPageResponse);
    });

    expect(searchRepositories).toHaveBeenCalledTimes(2);
  });
});
