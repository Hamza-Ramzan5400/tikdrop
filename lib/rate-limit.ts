// Simple fixed-window per-key rate limiter (in-memory, per instance).
type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, limit: number, windowMs: number): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || now > b.reset) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (b.count >= limit) return { allowed: false, retryAfterSec: Math.ceil((b.reset - now) / 1000) };
  b.count++;
  return { allowed: true, retryAfterSec: 0 };
}
export function rateLimitClear() { buckets.clear(); }
export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "unknown").trim();
}
