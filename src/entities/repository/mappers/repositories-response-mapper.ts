import type { RepositoriesResponseDTO } from '../model/repositories-response-dto';
import type { RepositoriesResponse } from '../model/repositories-response';
import { mapRepository } from './repository-mapper';

export function mapRepositoriesResponse(dto: RepositoriesResponseDTO): RepositoriesResponse {
  return {
    totalCount: dto.total_count,
    incompleteResults: dto.incomplete_results,
    items: dto.items.map(mapRepository),
  };
}
