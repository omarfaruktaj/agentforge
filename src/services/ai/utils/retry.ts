import { logger } from "@/lib/logger";

interface RetryOptions {
  maxRetries: number;
  baseDelay: number;
  maxDelay: number;
  retryableStatuses: number[];
}

const DEFAULT_RETRY_OPTIONS: RetryOptions = {
  maxRetries: 3,
  baseDelay: 1000,
  maxDelay: 30000,
  retryableStatuses: [429, 500, 502, 503, 504],
};

/**
 * Custom error class that captures the HTTP status for retry decisions.
 */
export class RetryableError extends Error {
  public readonly status?: number;
  public readonly retryable: boolean;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "RetryableError";
    this.status = status;
    this.retryable = status != null && DEFAULT_RETRY_OPTIONS.retryableStatuses.includes(status);
  }
}

/**
 * Computes the delay for a given attempt using exponential backoff with jitter.
 *
 * Formula: min(baseDelay * 2^attempt + random_jitter, maxDelay)
 */
function computeDelay(attempt: number, options: RetryOptions): number {
  const exponentialDelay = options.baseDelay * Math.pow(2, attempt);
  const jitter = Math.random() * options.baseDelay;
  return Math.min(exponentialDelay + jitter, options.maxDelay);
}

/**
 * Determines whether an error is retryable based on its status code.
 */
function isRetryable(error: unknown, options: RetryOptions): boolean {
  if (error instanceof RetryableError) {
    return error.retryable;
  }

  if (error instanceof Error) {
    // Network errors (fetch failed entirely) are retryable
    const networkErrorNames = ["AbortError", "TimeoutError", "TypeError"];
    if (networkErrorNames.includes(error.name)) {
      return true;
    }

    // Check if the error message contains a retryable status code
    for (const status of options.retryableStatuses) {
      if (error.message.includes(String(status))) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Executes a function with retry logic using exponential backoff with jitter.
 *
 * Only retries on transient failures (429 rate limits, 5xx server errors).
 * Non-retryable errors throw immediately.
 *
 * @param fn - The async function to execute
 * @param options - Partial override of retry options
 * @returns The result of the function
 *
 * @example
 * ```ts
 * const result = await withRetry(
 *   () => fetch("https://api.openai.com/v1/chat/completions", opts),
 *   { maxRetries: 3, baseDelay: 1000 }
 * );
 * ```
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  options?: Partial<RetryOptions>
): Promise<T> {
  const opts: RetryOptions = { ...DEFAULT_RETRY_OPTIONS, ...options };
  const retryLogger = logger.withContext({ component: "retry" });

  let lastError: unknown;

  for (let attempt = 0; attempt <= opts.maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      if (!isRetryable(error, opts)) {
        retryLogger.error("Non-retryable error encountered", error, {
          attempt,
        });
        throw error;
      }

      if (attempt === opts.maxRetries) {
        retryLogger.error("Max retries exceeded", error, {
          attempt,
          maxRetries: opts.maxRetries,
        });
        throw error;
      }

      const delay = computeDelay(attempt, opts);

      const statusInfo =
        error instanceof RetryableError && error.status
          ? ` (status ${error.status})`
          : "";

      retryLogger.warn(`Retrying after ${delay}ms${statusInfo}`, {
        attempt: attempt + 1,
        maxRetries: opts.maxRetries,
        delayMs: delay,
      });

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  // This should be unreachable, but TypeScript needs it
  throw lastError;
}

export type { RetryOptions };
