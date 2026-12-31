export interface RepositoryOwner {
  id: number;
  login: string;
  avatarUrl: string;
  htmlUrl: string;
  type: string;
}

export interface Repository {
  id: number;
  name: string;
  fullName: string;
  description: string;
  htmlUrl: string;
  owner: RepositoryOwner;
  language: string;
  stargazersCount: number;
  forksCount: number;
  openIssuesCount: number;
  watchersCount: number;
  topics: string[];
  createdAt: string;
  updatedAt: string;
  visibility: string;
}
