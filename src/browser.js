/**
 * Browser entry point: re-exports the public API and exposes it globally
 * for classic script tags (window.JDapi namespace and window.MyJDApi).
 */
import * as JDapi from './index.js';

export * from './index.js';

if (typeof window !== 'undefined') {
    window.JDapi = JDapi;
    window.MyJDApi = JDapi.MyJDApi;
}
