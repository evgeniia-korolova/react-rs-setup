import { fetchData } from '../../../shared/api/fetch-data';
import { mapRepositoriesResponse } from '../mappers/repositories-response-mapper';
import { REPOSITORIES_PER_PAGE } from '../model/constants';
import type { RepositoriesResponse } from '../model/repositories-response';
import { isRepositoriesResponse } from '../validators/repositories-validator';

export async function searchRepositories(
  query: string,
  page: number,
): Promise<RepositoriesResponse> {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    per_page: String(REPOSITORIES_PER_PAGE),
  });

  const data = await fetchData(`https://api.github.com/search/repositories?${params.toString()}`);

  if (!isRepositoriesResponse(data)) {
    throw new Error('Invalid GitHub repositories response');
  }

  return mapRepositoriesResponse(data);
}
