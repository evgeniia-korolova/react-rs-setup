import { describe, expect, it } from 'vitest';
import { isRepository, isRepositoryOwner } from './repository-validator';

const validOwner = {
  id: 1,
  login: 'facebook',
  avatar_url: 'https://avatars.githubusercontent.com/u/69631',
  html_url: 'https://github.com/facebook',
  type: 'Organization',
};

const validRepository = {
  id: 123,
  name: 'react',
  full_name: 'facebook/react',
  description: 'A JavaScript library for building user interfaces',
  html_url: 'https://github.com/facebook/react',
  owner: validOwner,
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
  pushed_at: '2026-12-29T12:00:00Z',
  homepage: null,
  fork: false,
  archived: false,
  created_at: '2013-05-24T16:15:54Z',
  updated_at: '2026-12-29T12:00:00Z',
  visibility: 'public',
};

const validLicense = {
  key: 'mit',
  name: 'MIT License',
  spdx_id: 'MIT',
};

describe('isRepositoryOwner', () => {
  it('returns true for a valid repository owner', () => {
    expect(isRepositoryOwner(validOwner)).toBe(true);
  });

  it('returns false for an invalid repository owner', () => {
    expect(isRepositoryOwner({ ...validOwner, id: '1' })).toBe(false);
  });

  it('returns false for null', () => {
    expect(isRepositoryOwner(null)).toBe(false);
  });

  it.each([
    ['id', 'invalid'],
    ['login', 123],
    ['avatar_url', 123],
    ['html_url', 123],
    ['type', 123],
  ])('returns false when owner %s has an invalid type', (field, value) => {
    expect(isRepositoryOwner({ ...validRepository.owner, [field]: value })).toBe(false);
  });
});

describe('isRepository', () => {
  it('returns true for a valid repository', () => {
    expect(isRepository(validRepository)).toBe(true);
  });

  it('accepts null description and language', () => {
    expect(
      isRepository({
        ...validRepository,
        description: null,
        language: null,
      }),
    ).toBe(true);
  });

  it('returns false when a required field is missing', () => {
    const { name: _, ...repositoryWithoutName } = validRepository;

    expect(isRepository(repositoryWithoutName)).toBe(false);
  });

  it('returns false when the owner is invalid', () => {
    expect(
      isRepository({
        ...validRepository,
        owner: null,
      }),
    ).toBe(false);
  });

  it('returns false when topics contains a non-string value', () => {
    expect(
      isRepository({
        ...validRepository,
        topics: ['react', 123],
      }),
    ).toBe(false);
  });

  it('returns false for null', () => {
    expect(isRepository(null)).toBe(false);
  });
});

describe('isRepository license validation', () => {
  it('returns true when license is a valid object', () => {
    expect(
      isRepository({
        ...validRepository,
        license: {
          key: 'mit',
          name: 'MIT License',
          spdx_id: 'MIT',
        },
      }),
    ).toBe(true);
  });

  it('returns false when license has an invalid structure', () => {
    expect(
      isRepository({
        ...validRepository,
        license: {
          key: 'mit',
          name: 'MIT License',
          spdx_id: 123,
        },
      }),
    ).toBe(false);
  });

  it('returns true when license is null', () => {
    expect(isRepository({ ...validRepository, license: null })).toBe(true);
  });

  it.each([
    ['key', 123],
    ['name', 123],
  ])('returns false when license %s has an invalid type', (field, value) => {
    expect(
      isRepository({
        ...validRepository,
        license: { ...validLicense, [field]: value },
      }),
    ).toBe(false);
  });
});

describe('isRepository additional DTO fields', () => {
  it.each([
    ['default_branch', 123],
    ['pushed_at', 123],
    ['homepage', 123],
    ['visibility', 123],
    ['fork', 'false'],
    ['archived', 'false'],
  ])('returns false when %s has an invalid type', (field, value) => {
    expect(isRepository({ ...validRepository, [field]: value })).toBe(false);
  });

  it('accepts null pushed_at and homepage', () => {
    expect(
      isRepository({
        ...validRepository,
        pushed_at: null,
        homepage: null,
      }),
    ).toBe(true);
  });
});
