const DEFAULT_CACHE_TTL = 5 * 60 * 1000;

const rawCacheTTL = import.meta.env.VITE_QUERY_CACHE_TTL_MS;

const configuredCacheTTL = rawCacheTTL?.trim() ? Number(rawCacheTTL) : Number.NaN;
const DEFAULT_QUERY_GC_TIME = 5 * 60 * 1000;
const queryCacheTTL =
  Number.isFinite(configuredCacheTTL) && configuredCacheTTL >= 0
    ? configuredCacheTTL
    : DEFAULT_CACHE_TTL;

export const env = {
  queryCacheTTL,
  // Keep inactive queries cached for at least the entire staleTime.
  queryGcTime: Math.max(DEFAULT_QUERY_GC_TIME, queryCacheTTL),
};
