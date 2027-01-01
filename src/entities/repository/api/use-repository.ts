import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getRepository } from './get-repository';

export function useRepository(owner: string, repo: string) {
  const queryClient = useQueryClient();
  const queryKey = ['repository', owner, repo] as const;

  const queryResult = useQuery({
    queryKey: ['repository', owner, repo],
    queryFn: () => getRepository(owner, repo),
    enabled: Boolean(owner && repo),
  });

  return {
    ...queryResult,
    refresh: () =>
      queryClient.invalidateQueries({
        queryKey,
        exact: true,
      }),
  };
}
