import { lazy } from 'react';

/**
 * Wraps React.lazy with automatic retry on chunk-load failures.
 * Retries up to `maxRetries` times with exponential backoff (1s, 2s, 4s).
 * On final failure, forces a full page reload once (cache-busted) to handle
 * stale chunk references after deployments.
 */
const SESSION_KEY = 'lazy_reload';

function wait(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export function lazyWithRetry<T extends { default: React.ComponentType }>(
    factory: () => Promise<T>,
    maxRetries = 3
) {
    return lazy(() => retry(factory, maxRetries));
}

async function retry<T>(
    factory: () => Promise<T>,
    retries: number
): Promise<T> {
    try {
        return await factory();
    } catch (error) {
        if (retries > 0) {
            await wait(2 ** (3 - retries) * 1000); // 1s, 2s, 4s
            return retry(factory, retries - 1);
        }

        // All retries exhausted — try a single hard reload to bust stale chunks
        if (!sessionStorage.getItem(SESSION_KEY)) {
            sessionStorage.setItem(SESSION_KEY, '1');
            window.location.reload();
        }

        throw error;
    }
}
