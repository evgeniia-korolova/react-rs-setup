import type { Repository } from './repository';

export interface RepositoriesResponse {
  totalCount: number;
  incompleteResults: boolean;
  items: Repository[];
}
