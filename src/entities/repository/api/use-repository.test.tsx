import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getRepository } from './get-repository';
import { useRepository } from './use-repository';
import type { Repository } from '../model/repository';
import { env } from '../../../shared/config/env';

vi.mock('./get-repository', () => ({
  getRepository: vi.fn(),
}));

const mockRepository = {
  id: 1,
  name: 'react',
  fullName: 'facebook/react',
  description: 'A JavaScript library for building user interfaces',
  htmlUrl: 'https://github.com/facebook/react',
  owner: {
    id: 2,
    login: 'facebook',
    avatarUrl: 'https://avatars.githubusercontent.com/u/69631',
    htmlUrl: 'https://github.com/facebook',
    type: 'Organization',
  },
  language: 'JavaScript',
  stargazersCount: 100,
  forksCount: 20,
  openIssuesCount: 10,
  watchersCount: 100,
  topics: ['react'],
  createdAt: '2013-05-24T16:15:54Z',
  updatedAt: '2026-12-31T10:00:00Z',
  visibility: 'public',
} satisfies Repository;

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

describe('Fetching repository', () => {
  it('fetches repository details with the provided owner and name', async () => {
    vi.mocked(getRepository).mockResolvedValue(mockRepository);

    const { result } = renderHook(() => useRepository('facebook', 'react'), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(getRepository).toHaveBeenCalledWith('facebook', 'react');
    expect(result.current.data).toEqual(mockRepository);
  });
});

describe('Query enabling', () => {
  it('does not fetch when owner or repository name is empty', () => {
    const wrapper = createWrapper();

    renderHook(() => useRepository('', 'react'), { wrapper });
    renderHook(() => useRepository('facebook', ''), { wrapper });

    expect(getRepository).not.toHaveBeenCalled();
  });
});

describe('Query changes', () => {
  it('fetches details again when the repository changes', async () => {
    vi.mocked(getRepository).mockResolvedValue(mockRepository);

    const { rerender } = renderHook(({ owner, repo }) => useRepository(owner, repo), {
      initialProps: { owner: 'facebook', repo: 'react' },
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(getRepository).toHaveBeenCalledWith('facebook', 'react');
    });

    rerender({ owner: 'vercel', repo: 'next.js' });

    await waitFor(() => {
      expect(getRepository).toHaveBeenCalledWith('vercel', 'next.js');
    });

    expect(getRepository).toHaveBeenCalledTimes(2);
  });
});

describe('Cache reuse', () => {
  it('reuses cached data when returning to a previously loaded repository', async () => {
    const mockNextRepository = {
      ...mockRepository,
      id: 3,
      name: 'next.js',
      fullName: 'vercel/next.js',
      htmlUrl: 'https://github.com/vercel/next.js',
      owner: {
        ...mockRepository.owner,
        id: 4,
        login: 'vercel',
        htmlUrl: 'https://github.com/vercel',
      },
    } satisfies Repository;

    vi.mocked(getRepository)
      .mockResolvedValueOnce(mockRepository)
      .mockResolvedValueOnce(mockNextRepository);

    const { result, rerender } = renderHook(({ owner, repo }) => useRepository(owner, repo), {
      initialProps: { owner: 'facebook', repo: 'react' },
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.data).toEqual(mockRepository);
    });

    rerender({ owner: 'vercel', repo: 'next.js' });

    await waitFor(() => {
      expect(getRepository).toHaveBeenCalledTimes(2);
      expect(result.current.data).toEqual(mockNextRepository);
    });

    rerender({ owner: 'facebook', repo: 'react' });

    await waitFor(() => {
      expect(result.current.data).toEqual(mockRepository);
    });

    expect(getRepository).toHaveBeenCalledTimes(2);
  });
});

describe('Refreshing repository', () => {
  it('fetches repository details again when the query is refreshed', async () => {
    vi.mocked(getRepository).mockResolvedValue(mockRepository);

    const { result } = renderHook(() => useRepository('facebook', 'react'), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(getRepository).toHaveBeenCalledTimes(1);
    });

    await result.current.refresh();

    await waitFor(() => {
      expect(getRepository).toHaveBeenCalledTimes(2);
    });

    expect(getRepository).toHaveBeenLastCalledWith('facebook', 'react');
  });
});
