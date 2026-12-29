import type { RepositoryDTO } from './repository-dto';

export interface RepositoriesResponseDTO {
  total_count: number;
  incomplete_results: boolean;
  items: RepositoryDTO[];
}
