import { afterEach, describe, expect, it, vi } from 'vitest';
import { searchRepositories } from './search-repositories';

const repositoryDTO = {
  id: 1,
  name: 'react',
  full_name: 'facebook/react',
  description: 'React library',
  html_url: 'https://github.com/facebook/react',
  owner: {
    id: 2,
    login: 'facebook',
    avatar_url: 'https://avatars.githubusercontent.com/u/69631',
    html_url: 'https://github.com/facebook',
    type: 'Organization',
  },
  language: 'JavaScript',
  stargazers_count: 200000,
  forks_count: 40000,
  open_issues_count: 1000,
  watchers_count: 6000,
  topics: ['javascript', 'react'],
  license: {
    key: 'mit',
    name: 'MIT License',
    spdx_id: 'MIT',
  },
  default_branch: 'main',
  created_at: '2013-05-24T16:15:54Z',
  updated_at: '2026-12-29T12:00:00Z',
  pushed_at: '2026-12-29T12:00:00Z',
  homepage: null,
  visibility: 'public',
  fork: false,
  archived: false,
};
afterEach(() => {
  vi.restoreAllMocks();
});

describe('searchRepositories', () => {
  it('fetches, validates and maps repositories', async () => {
    const response = {
      total_count: 1,
      incomplete_results: false,
      items: [repositoryDTO],
    };

    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify(response), { status: 200 }));

    const result = await searchRepositories('react hooks', 2);

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://api.github.com/search/repositories?q=react+hooks&page=2&per_page=20',
    );
    expect(result).toEqual({
      totalCount: 1,
      incompleteResults: false,
      items: [
        {
          id: 1,
          name: 'react',
          fullName: 'facebook/react',
          description: 'React library',
          htmlUrl: 'https://github.com/facebook/react',
          owner: {
            id: 2,
            login: 'facebook',
            avatarUrl: 'https://avatars.githubusercontent.com/u/69631',
            htmlUrl: 'https://github.com/facebook',
            type: 'Organization',
          },
          language: 'JavaScript',
          stargazersCount: 200000,
          forksCount: 40000,
          openIssuesCount: 1000,
          watchersCount: 6000,
          topics: ['javascript', 'react'],
          createdAt: '2013-05-24T16:15:54Z',
          updatedAt: '2026-12-29T12:00:00Z',
          visibility: 'public',
        },
      ],
    });
  });
});

describe('searchRepositories errors', () => {
  it('throws an error when the response has an invalid structure', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ items: 'invalid' }), { status: 200 }),
    );

    await expect(searchRepositories('react', 1)).rejects.toThrow(
      'Invalid GitHub repositories response',
    );
  });
});
