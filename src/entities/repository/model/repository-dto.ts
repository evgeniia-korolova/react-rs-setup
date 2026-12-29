export interface RepositoryOwnerDTO {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  type: string;
}

export interface RepositoryDTO {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  owner: RepositoryOwnerDTO;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  watchers_count: number;
  topics: string[];
  license: {
    key: string;
    name: string;
    spdx_id: string | null;
  } | null;
  default_branch: string;
  created_at: string;
  updated_at: string;
  pushed_at: string | null;
  homepage: string | null;
  visibility: string;
  fork: boolean;
  archived: boolean;
}
