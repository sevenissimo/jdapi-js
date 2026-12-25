/**
 * Creates a small JSON session store on top of a localStorage-like object.
 * Only non-secret selection data should be stored (email, device id/name):
 * passwords and tokens must never be persisted by the library.
 * @param {Object | null} storage - Object with getItem/setItem/removeItem, or null for a no-op store.
 * @param {string} [key='jdapi-session'] - Storage key.
 * @returns {{save: Function, load: Function, clear: Function}} Session store.
 */
export function createSessionStore(storage, key = 'jdapi-session') {
    return {
        save(value) {
            try {
                storage?.setItem(key, JSON.stringify(value));
            } catch (e) {
                // Storage may be unavailable (private mode, quota); persistence is best-effort.
            }
        },
        load() {
            try {
                const raw = storage?.getItem(key);
                return raw ? JSON.parse(raw) : null;
            } catch (e) {
                return null;
            }
        },
        clear() {
            try {
                storage?.removeItem(key);
            } catch (e) {
                // Best-effort, see save().
            }
        }
    };
}

/**
 * Creates a session store backed by window.localStorage when available.
 * @param {string} [key='jdapi-session'] - Storage key.
 * @returns {{save: Function, load: Function, clear: Function}} Session store (no-op without localStorage).
 */
export function createBrowserSessionStore(key = 'jdapi-session') {
    const storage = typeof globalThis !== 'undefined' ? globalThis.localStorage ?? null : null;
    return createSessionStore(storage, key);
}
