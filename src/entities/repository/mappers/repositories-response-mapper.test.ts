import { describe, expect, it } from 'vitest';
import { mapRepositoriesResponse } from './repositories-response-mapper';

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
  license: null,
  default_branch: 'main',
  created_at: '2013-05-24T16:15:54Z',
  updated_at: '2026-12-29T12:00:00Z',
  pushed_at: null,
  homepage: null,
  visibility: 'public',
  fork: false,
  archived: false,
};

const responseDTO = {
  total_count: 1,
  incomplete_results: false,
  items: [repositoryDTO],
};

describe('mapRepositoriesResponse', () => {
  it('maps response metadata and repository items', () => {
    expect(mapRepositoriesResponse(responseDTO)).toEqual({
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

  it('maps an empty items array', () => {
    expect(mapRepositoriesResponse({ ...responseDTO, items: [] })).toEqual({
      totalCount: 1,
      incompleteResults: false,
      items: [],
    });
  });
});
