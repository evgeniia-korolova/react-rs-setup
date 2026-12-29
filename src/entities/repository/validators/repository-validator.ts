import { isRecord } from './is-record.validator';

export function isRepositoryOwner(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.id === 'number' &&
    typeof value.login === 'string' &&
    typeof value.avatar_url === 'string' &&
    typeof value.html_url === 'string' &&
    typeof value.type === 'string'
  );
}

export function isRepository(value: unknown): boolean {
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
    typeof value.created_at === 'string' &&
    typeof value.updated_at === 'string' &&
    typeof value.visibility === 'string'
  );
}
