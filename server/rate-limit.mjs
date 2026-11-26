// Per-instance burst guard, one bucket per verified user key. Deployment authentication remains the primary access boundary.
// Known limit: counters live in function memory, so this is NOT a globally coordinated quota across serverless instances.
// The AI trial budget is the separate shared, atomic control for model calls.
export function createRateLimit({
  now = () => Date.now(),
  limit = 3,
  windowMs = 60000,
  maxKeys = 500,
} = {}) {
  const buckets = new Map();
  return function take(key = "anonymous") {
    const at = now();
    let b = buckets.get(key);
    if (!b) {
      if (buckets.size >= maxKeys) {
        for (const [k, v] of buckets)
          if (at - v.opened >= windowMs || at < v.opened) buckets.delete(k);
        if (buckets.size >= maxKeys)
          return { allowed: false, retryAfter: Math.ceil(windowMs / 1000) };
      }
      b = { opened: at, used: 0 };
      buckets.set(key, b);
    }
    if (at - b.opened >= windowMs || at < b.opened) {
      b.opened = at;
      b.used = 0;
    }
    if (b.used >= limit)
      return {
        allowed: false,
        retryAfter: Math.max(1, Math.ceil((windowMs - at + b.opened) / 1000)),
      };
    b.used++;
    return { allowed: true, remaining: limit - b.used };
  };
}
