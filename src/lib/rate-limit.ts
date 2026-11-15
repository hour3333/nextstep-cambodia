/**
 * Small in-memory limits for the assistant API. Per server instance only: use a shared store
 * (e.g. Redis) if the assistant gets real traffic.
 */

/**
 * Client IP for rate limiting. `x-real-ip` is set by the hosting proxy (Vercel overwrites it), so a
 * client cannot choose it. The FIRST `x-forwarded-for` entry is client-controlled, so only the LAST
 * one (appended by the nearest proxy) is used as a fallback.
 */
export function clientIp(headers: Headers) {
  const real = headers.get("x-real-ip")?.trim();
  if (real) return real;
  const chain = headers
    .get("x-forwarded-for")
    ?.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return chain?.at(-1) ?? "local";
}

/** Sliding-window limiter: at most `limit` hits per key per `windowMs`. Expired keys are pruned. */
export function createLimiter(limit: number, windowMs: number, maxKeys = 5_000) {
  const hits = new Map<string, number[]>();
  return function limited(key: string, now = Date.now()) {
    if (hits.size > maxKeys) {
      for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
    }
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(key, recent);
    return recent.length > limit;
  };
}
