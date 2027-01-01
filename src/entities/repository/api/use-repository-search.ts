import { useQuery, useQueryClient } from '@tanstack/react-query';
import { searchRepositories } from './search-repositories';

export function useRepositorySearch(query: string, page: number) {
  const normalizedQuery = query.trim();
  const queryKey = ['repositories', normalizedQuery, page] as const;
  const queryClient = useQueryClient();

  const queryResult = useQuery({
    queryKey,
    queryFn: () => searchRepositories(normalizedQuery, page),
    enabled: normalizedQuery.length > 0,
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
