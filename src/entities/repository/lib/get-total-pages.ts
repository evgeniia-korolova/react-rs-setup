import { MAX_SEARCH_RESULTS, REPOSITORIES_PER_PAGE } from '../model/constants';

export function getTotalPages(totalCount: number): number {
  return Math.ceil(Math.min(totalCount, MAX_SEARCH_RESULTS) / REPOSITORIES_PER_PAGE);
}
