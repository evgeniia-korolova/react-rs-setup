import { QueryClient } from '@tanstack/react-query';
import { env } from '../../shared/config/env';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: env.queryCacheTTL,
      gcTime: env.queryGcTime,
    },
  },
});
