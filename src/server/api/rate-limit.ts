interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitMap = new Map<string, RateLimitEntry>();

interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
}

const DEFAULT_OPTIONS: RateLimitOptions = {
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 60,
};

/**
 * Maximum number of entries before triggering lazy cleanup.
 * This prevents the map from growing unbounded in long-running processes.
 */
const MAX_ENTRIES_BEFORE_CLEANUP = 10000;

/**
 * Perform lazy cleanup of expired entries when the map exceeds the threshold.
 * This is more serverless-friendly than a global setInterval, which
 * never stops and doesn't persist properly in serverless environments.
 */
function lazyCleanup(): void {
  if (rateLimitMap.size < MAX_ENTRIES_BEFORE_CLEANUP) {
    return;
  }

  const now = Date.now();
  for (const [key, entry] of rateLimitMap.entries()) {
    if (now > entry.resetTime) {
      rateLimitMap.delete(key);
    }
  }
}

export function rateLimit(
  identifier: string,
  options: Partial<RateLimitOptions> = {}
): { success: boolean; remaining: number; resetTime: number } {
  const config = { ...DEFAULT_OPTIONS, ...options };
  const now = Date.now();

  // Lazy cleanup: remove expired entries when map gets too large
  lazyCleanup();

  const entry = rateLimitMap.get(identifier);

  if (!entry || now > entry.resetTime) {
    const resetTime = now + config.windowMs;
    rateLimitMap.set(identifier, { count: 1, resetTime });
    return {
      success: true,
      remaining: config.maxRequests - 1,
      resetTime,
    };
  }

  if (entry.count >= config.maxRequests) {
    return {
      success: false,
      remaining: 0,
      resetTime: entry.resetTime,
    };
  }

  entry.count += 1;
  return {
    success: true,
    remaining: config.maxRequests - entry.count,
    resetTime: entry.resetTime,
  };
}

export function getRateLimitHeaders(
  remaining: number,
  resetTime: number,
  maxRequests: number
) {
  return {
    "X-RateLimit-Limit": maxRequests.toString(),
    "X-RateLimit-Remaining": remaining.toString(),
    "X-RateLimit-Reset": new Date(resetTime).toISOString(),
  };
}

export function clearRateLimit(identifier: string) {
  rateLimitMap.delete(identifier);
}

export function clearAllRateLimits() {
  rateLimitMap.clear();
}
