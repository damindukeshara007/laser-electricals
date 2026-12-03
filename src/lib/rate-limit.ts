/**
 * Sliding-window rate limiter, in memory.
 *
 * Works for a single long-lived Node server (`next start`, a VPS, a container).
 * On serverless or multi-instance hosting each instance keeps its own counters,
 * so swap this for a shared store (Redis / Upstash) behind the same function.
 */

type Options = { limit: number; windowMs: number };
type Result = { ok: true } | { ok: false; retryAfterMs: number };

const buckets = new Map<string, number[]>();
const MAX_KEYS = 5000;

export function rateLimit(key: string, { limit, windowMs }: Options): Result {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);

  if (hits.length >= limit) {
    buckets.set(key, hits);
    return { ok: false, retryAfterMs: windowMs - (now - hits[0]) };
  }

  hits.push(now);
  buckets.set(key, hits);

  if (buckets.size > MAX_KEYS) {
    for (const [k, times] of buckets) {
      if (times.every((t) => now - t >= windowMs)) buckets.delete(k);
    }
  }
  return { ok: true };
}

/** Client address from proxy headers (set by Vercel and most reverse proxies). */
export function clientKey(h: Headers): string {
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || h.get("x-real-ip") || "unknown";
}
