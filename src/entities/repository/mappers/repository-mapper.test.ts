import { describe, expect, it } from 'vitest';
import type { RepositoryDTO } from '../model/repository-dto';
import { mapRepository } from './repository-mapper';

const repositoryDTO: RepositoryDTO = {
  id: 123,
  name: 'react',
  full_name: 'facebook/react',
  description: 'A JavaScript library for building user interfaces',
  html_url: 'https://github.com/facebook/react',
  owner: {
    id: 1,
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
  pushed_at: '2026-12-29T12:00:00Z',
  homepage: null,
  fork: false,
  archived: false,
  created_at: '2013-05-24T16:15:54Z',
  updated_at: '2026-12-29T12:00:00Z',
  visibility: 'public',
};

describe('mapRepository', () => {
  it('maps all repository fields to the domain model', () => {
    expect(mapRepository(repositoryDTO)).toEqual({
      id: 123,
      name: 'react',
      fullName: 'facebook/react',
      description: 'A JavaScript library for building user interfaces',
      htmlUrl: 'https://github.com/facebook/react',
      owner: {
        id: 1,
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
    });
  });

  it('uses fallback values when description and language are null', () => {
    const repositoryWithoutOptionalFields: RepositoryDTO = {
      ...repositoryDTO,
      description: null,
      language: null,
    };

    expect(mapRepository(repositoryWithoutOptionalFields)).toMatchObject({
      description: 'No description provided',
      language: 'Not specified',
    });
  });
});
