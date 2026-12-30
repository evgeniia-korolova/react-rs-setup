import { useQuery } from '@tanstack/react-query';
import { searchRepositories } from './search-repositories';

export function useRepositorySearch(query: string, page: number) {
  const normalizedQuery = query.trim();
  return useQuery({
    queryKey: ['repositories', normalizedQuery, page],
    queryFn: () => searchRepositories(normalizedQuery, page),
    enabled: normalizedQuery.length > 0,
  });
}
