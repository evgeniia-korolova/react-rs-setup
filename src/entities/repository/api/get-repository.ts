import { fetchData } from '../../../shared/api/fetch-data';
import { mapRepository } from '../mappers/repository-mapper';
import type { Repository } from '../model/repository';
import { isRepository } from '../validators/repository-validator';

export async function getRepository(owner: string, repo: string): Promise<Repository> {
  const data = await fetchData(`https://api.github.com/repos/${owner}/${repo}`);

  if (!isRepository(data)) {
    throw new Error('Invalid GitHub repository response');
  }

  return mapRepository(data);
}
