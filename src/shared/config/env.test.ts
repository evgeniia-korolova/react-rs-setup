import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('env', () => {
  it('uses the configured cache TTL', async () => {
    vi.stubEnv('VITE_QUERY_CACHE_TTL_MS', '600000');
    const { env } = await import('./env');

    expect(env.queryCacheTTL).toBe(600000);
    expect(env.queryGcTime).toBe(600000);
  });

  it('uses the default TTL when the variable is missing', async () => {
    vi.unstubAllEnvs();
    const { env } = await import('./env');

    expect(env.queryCacheTTL).toBe(300000);
    expect(env.queryGcTime).toBe(300000);
  });

  it('uses the default TTL when the variable is empty', async () => {
    vi.stubEnv('VITE_QUERY_CACHE_TTL_MS', '');
    const { env } = await import('./env');

    expect(env.queryCacheTTL).toBe(300000);
    expect(env.queryGcTime).toBe(300000);
  });

  it('uses the default TTL when the variable is invalid', async () => {
    vi.stubEnv('VITE_QUERY_CACHE_TTL_MS', 'invalid');
    const { env } = await import('./env');

    expect(env.queryCacheTTL).toBe(300000);
    expect(env.queryGcTime).toBe(300000);
  });

  it('uses the default TTL when the variable is negative', async () => {
    vi.stubEnv('VITE_QUERY_CACHE_TTL_MS', '-1000');
    const { env } = await import('./env');

    expect(env.queryCacheTTL).toBe(300000);
    expect(env.queryGcTime).toBe(300000);
  });

  it('allows zero as the configured TTL', async () => {
    vi.stubEnv('VITE_QUERY_CACHE_TTL_MS', '0');

    const { env } = await import('./env');

    expect(env.queryCacheTTL).toBe(0);
    expect(env.queryGcTime).toBe(300000);
  });
});

describe('queryGcTime', () => {
  it('keeps gcTime at its default when the configured TTL is shorter', async () => {
    vi.stubEnv('VITE_QUERY_CACHE_TTL_MS', '120000');

    const { env } = await import('./env');

    expect(env.queryCacheTTL).toBe(120000);
    expect(env.queryGcTime).toBe(300000);
  });
});
