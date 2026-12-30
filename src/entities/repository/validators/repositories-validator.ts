import type { RepositoriesResponseDTO } from '../model/repositories-response-dto';
import { isRecord } from './is-record.validator';
import { isRepository } from './repository-validator';

export function isRepositoriesResponse(value: unknown): value is RepositoriesResponseDTO {
  return (
    isRecord(value) &&
    typeof value.total_count === 'number' &&
    typeof value.incomplete_results === 'boolean' &&
    Array.isArray(value.items) &&
    value.items.every(isRepository)
  );
}
