import type { RepositoryDTO, RepositoryOwnerDTO } from '../model/repository-dto';
import { isRecord } from './is-record.validator';

export function isRepositoryOwner(value: unknown): value is RepositoryOwnerDTO {
  return (
    isRecord(value) &&
    typeof value.id === 'number' &&
    typeof value.login === 'string' &&
    typeof value.avatar_url === 'string' &&
    typeof value.html_url === 'string' &&
    typeof value.type === 'string'
  );
}

function isLicense(value: unknown): value is NonNullable<RepositoryDTO['license']> {
  return (
    isRecord(value) &&
    typeof value.key === 'string' &&
    typeof value.name === 'string' &&
    (typeof value.spdx_id === 'string' || value.spdx_id === null)
  );
}

export function isRepository(value: unknown): value is RepositoryDTO {
  return (
    isRecord(value) &&
    typeof value.id === 'number' &&
    typeof value.name === 'string' &&
    typeof value.full_name === 'string' &&
    (typeof value.description === 'string' || value.description === null) &&
    typeof value.html_url === 'string' &&
    isRepositoryOwner(value.owner) &&
    (typeof value.language === 'string' || value.language === null) &&
    typeof value.stargazers_count === 'number' &&
    typeof value.forks_count === 'number' &&
    typeof value.open_issues_count === 'number' &&
    typeof value.watchers_count === 'number' &&
    Array.isArray(value.topics) &&
    value.topics.every((topic) => typeof topic === 'string') &&
    (value.license === null || isLicense(value.license)) &&
    typeof value.default_branch === 'string' &&
    typeof value.created_at === 'string' &&
    typeof value.updated_at === 'string' &&
    (typeof value.pushed_at === 'string' || value.pushed_at === null) &&
    (typeof value.homepage === 'string' || value.homepage === null) &&
    typeof value.visibility === 'string' &&
    typeof value.fork === 'boolean' &&
    typeof value.archived === 'boolean'
  );
}
