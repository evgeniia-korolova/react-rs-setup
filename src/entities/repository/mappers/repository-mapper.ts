import type { Repository, RepositoryOwner } from '../model/repository';
import type { RepositoryDTO } from '../model/repository-dto';

function mapRepositoryOwner(owner: RepositoryDTO['owner']): RepositoryOwner {
  return {
    id: owner.id,
    login: owner.login,
    avatarUrl: owner.avatar_url,
    htmlUrl: owner.html_url,
    type: owner.type,
  };
}

export function mapRepository(dto: RepositoryDTO): Repository {
  return {
    id: dto.id,
    name: dto.name,
    fullName: dto.full_name,
    description: dto.description ?? 'No description provided',
    htmlUrl: dto.html_url,
    owner: mapRepositoryOwner(dto.owner),
    language: dto.language ?? 'Not specified',
    stargazersCount: dto.stargazers_count,
    forksCount: dto.forks_count,
    openIssuesCount: dto.open_issues_count,
    watchersCount: dto.watchers_count,
    topics: dto.topics,
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
    visibility: dto.visibility,
  };
}
