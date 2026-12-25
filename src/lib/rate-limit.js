const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const store = new Map();
export function checkRateLimit(key) {
    const now = Date.now();
    if (store.size > 500) {
        for (const [entryKey, entry] of store.entries()) {
            if (entry.resetAt <= now) {
                store.delete(entryKey);
            }
        }
    }
    const current = store.get(key);
    if (!current || current.resetAt <= now) {
        store.set(key, { count: 1, resetAt: now + WINDOW_MS });
        return { allowed: true, retryAfterSec: 0 };
    }
    if (current.count >= MAX_REQUESTS) {
        return {
            allowed: false,
            retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
        };
    }
    current.count += 1;
    store.set(key, current);
    return { allowed: true, retryAfterSec: 0 };
}
