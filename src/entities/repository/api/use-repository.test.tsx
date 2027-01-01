import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getRepository } from './get-repository';
import { useRepository } from './use-repository';
import type { Repository } from '../model/repository';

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
        staleTime: Infinity,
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
  it('reuses cached data when the same repository is requested again', async () => {
    vi.mocked(getRepository).mockResolvedValue(mockRepository);

    const wrapper = createWrapper();

    const firstRender = renderHook(() => useRepository('facebook', 'react'), { wrapper });

    await waitFor(() => {
      expect(firstRender.result.current.isSuccess).toBe(true);
    });

    firstRender.unmount();

    const secondRender = renderHook(() => useRepository('facebook', 'react'), { wrapper });

    expect(secondRender.result.current.data).toEqual(mockRepository);
    expect(getRepository).toHaveBeenCalledTimes(1);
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
