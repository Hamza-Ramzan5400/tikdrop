// Short-lived in-memory cache. TikWM signed URLs expire, so TTL is 10 minutes.
// Per-instance only (fine for Vercel serverless warm instances); swap for Redis at scale.
type Entry<T> = { value: T; expires: number };
const store = new Map<string, Entry<unknown>>();
export const CACHE_TTL_MS = 10 * 60 * 1000;

export function cacheGet<T>(key: string): T | undefined {
  const e = store.get(key);
  if (!e) return undefined;
  if (Date.now() > e.expires) { store.delete(key); return undefined; }
  return e.value as T;
}
export function cacheSet<T>(key: string, value: T, ttlMs = CACHE_TTL_MS) {
  if (store.size > 500) store.clear(); // simple bound against unbounded growth
  store.set(key, { value, expires: Date.now() + ttlMs });
}
export function cacheClear() { store.clear(); }
