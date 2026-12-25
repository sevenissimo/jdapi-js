import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as lib from '../src/index.js';

test('entry point re-exports exceptions and constants', () => {
    for (const name of [
        'MYJDException', 'MYJDApiException', 'MYJDConnectionException',
        'MYJDDecodeException', 'MYJDDeviceNotFoundException',
        'MYJDAuthFailedException', 'MYJDUnknownException'
    ]) {
        assert.equal(typeof lib[name], 'function', name + ' should be exported');
    }
    assert.equal(lib.EXCEPTION_AUTH_FAILED, 'AUTH_FAILED');
    assert.equal(lib.EXCEPTION_MYJD, 'MYJD');
});

test('package self-import resolves to the ESM build', async () => {
    const pkg = await import('jdapi');
    assert.equal(typeof pkg.JDApiClient, 'function');
    assert.equal(typeof pkg.MYJDApiException, 'function');
});

test('browser and node subpath entries resolve', async () => {
    const browser = await import('jdapi/browser');
    assert.equal(typeof browser.JDApiClient, 'function');
    const node = await import('jdapi/node');
    assert.equal(typeof node.JDApiClient, 'function');
});

test('generated type declarations cover the public API', async () => {
    const fs = await import('node:fs');
    const dts = fs.readFileSync(new URL('../dist/index.d.ts', import.meta.url), 'utf8');
    assert.match(dts, /declare class JDApiClient/);
    assert.match(dts, /connect\(/);
    assert.match(dts, /declare class JDDevice/);
    assert.match(dts, /EXCEPTION_AUTH_FAILED/);
});
