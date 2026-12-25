/**
 * Runs callbacks one at a time, preserving invocation order.
 * Used to serialize API requests so the shared request id cannot race.
 */
export class RequestQueue {
    constructor() {
        /** @type {Promise<void>} Tail of the queue chain. */
        this.tail = Promise.resolve();
    }

    /**
     * Enqueues a callback after all previously enqueued ones settled.
     * @param {Function} fn - Callback to run exclusively.
     * @returns {Promise<any>} Result of the callback.
     */
    run(fn) {
        const result = this.tail.then(fn, fn);
        this.tail = result.catch(() => {});
        return result;
    }
}

/**
 * Performs a fetch with an optional timeout.
 * @param {Function} fetchImpl - Fetch implementation to use.
 * @param {string} url - Request URL.
 * @param {Object} [options] - Fetch options.
 * @param {number} [timeoutMs] - Timeout in milliseconds.
 * @param {AbortSignal} [signal] - Caller abort signal, combined with the timeout when supported.
 * @returns {Promise<{status: number, text: string}>} Status and body text.
 */
export async function fetchWithTimeout(fetchImpl, url, options = {}, timeoutMs = undefined, signal = undefined) {
    const signals = [];
    if (signal) signals.push(signal);

    let timer = null;
    if (timeoutMs !== undefined && timeoutMs !== null) {
        if (typeof AbortSignal.timeout === 'function') {
            signals.push(AbortSignal.timeout(timeoutMs));
        } else {
            const timeoutController = new AbortController();
            timer = setTimeout(() => timeoutController.abort(new Error('Request timed out')), timeoutMs);
            timer.unref?.();
            signals.push(timeoutController.signal);
        }
    }

    let effectiveSignal;
    if (signals.length === 0) {
        effectiveSignal = undefined;
    } else if (signals.length === 1) {
        effectiveSignal = signals[0];
    } else if (typeof AbortSignal.any === 'function') {
        effectiveSignal = AbortSignal.any(signals);
    } else {
        const combined = new AbortController();
        for (const source of signals) {
            if (source.aborted) {
                combined.abort(source.reason);
            } else {
                source.addEventListener('abort', () => combined.abort(source.reason), { once: true });
            }
        }
        effectiveSignal = combined.signal;
    }

    try {
        const res = await fetchImpl(url, { ...options, signal: effectiveSignal });
        return { status: res.status, text: await res.text() };
    } finally {
        if (timer !== null) clearTimeout(timer);
    }
}
