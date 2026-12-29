const DEFAULT_CACHE_TTL = 5 * 60 * 1000;

const rawCacheTTL = import.meta.env.VITE_QUERY_CACHE_TTL_MS;
const configuredCacheTTL = rawCacheTTL?.trim() ? Number(rawCacheTTL) : Number.NaN;

export const env = {
  queryCacheTTL:
    Number.isFinite(configuredCacheTTL) && configuredCacheTTL >= 0
      ? configuredCacheTTL
      : DEFAULT_CACHE_TTL,
};
