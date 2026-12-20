type RateLimiterOptions = {
  limit: number;
  windowMs: number;
};

type RateLimiter = {
  (key: string, now?: number): boolean;
  /** Number of keys currently tracked (for tests and debugging). */
  size: () => number;
};

/**
 * Fixed-window, in-memory rate limiter.
 * Best effort only: each server instance keeps its own counts.
 * For a hard limit across instances, swap this for Upstash/Redis or Turnstile.
 */
export const createRateLimiter = ({ limit, windowMs }: RateLimiterOptions): RateLimiter => {
  const hits = new Map<string, { count: number; resetAt: number }>();
  let nextSweepAt = 0;

  // Drop expired windows at most once per window, so memory stays bounded.
  const sweep = (now: number) => {
    if (now < nextSweepAt) return;
    nextSweepAt = now + windowMs;
    for (const [key, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(key);
    }
  };

  const isAllowed = (key: string, now: number = Date.now()): boolean => {
    sweep(now);
    const entry = hits.get(key);

    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }

    if (entry.count >= limit) return false;

    entry.count += 1;
    return true;
  };

  return Object.assign(isAllowed, { size: () => hits.size });
};
