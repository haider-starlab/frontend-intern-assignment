import { QueryClient } from '@tanstack/react-query';
import { ApiRequestError } from '@/api/client';

/**
 * Defaults are set once here rather than per-hook.
 *
 * `refetchOnWindowFocus` is off on purpose: freshness in this app comes from
 * the event stream, not from polling. Refetching on every tab focus would
 * fight the stream and cost 900 zones' worth of requests for nothing.
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        gcTime: 5 * 60_000,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
          // A 404 or a 409 will fail identically on retry — surface it now.
          if (error instanceof ApiRequestError && !error.isRetryable) return false;
          // Reads fail 10% of the time by design; one retry absorbs most of
          // that without hiding a genuine outage.
          return failureCount < 1;
        },
      },
      mutations: {
        // Commands are not idempotent — never retry them automatically.
        retry: false,
      },
    },
  });
}
