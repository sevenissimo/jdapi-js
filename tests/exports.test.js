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
    const pkg = await import('jdapi-js');
    assert.equal(typeof pkg.MyJDApi, 'function');
    assert.equal(typeof pkg.MYJDApiException, 'function');
});
