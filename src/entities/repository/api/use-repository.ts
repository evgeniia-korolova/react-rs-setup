import { useQuery } from '@tanstack/react-query';
import { getRepository } from './get-repository';

export function useRepository(owner: string, repo: string) {
  return useQuery({
    queryKey: ['repository', owner, repo],
    queryFn: () => getRepository(owner, repo),
    enabled: Boolean(owner && repo),
  });
}
