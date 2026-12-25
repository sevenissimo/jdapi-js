/**
 * Browser entry point: re-exports the public API.
 * The classic-script global bundle is produced by the build with
 * esbuild --global-name=JDapi, exposing window.JDapi with all exports.
 */
export * from './index.js';
