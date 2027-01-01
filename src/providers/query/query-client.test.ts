import { describe, expect, it } from 'vitest';
import { env } from '../../shared/config/env';
import { queryClient } from './query-client';

describe('queryClient', () => {
  it('uses the configured cache TTL as staleTime', () => {
    expect(queryClient.getDefaultOptions().queries?.staleTime).toBe(env.queryCacheTTL);
    expect(queryClient.getDefaultOptions().queries?.gcTime).toBe(env.queryGcTime);
  });
});
