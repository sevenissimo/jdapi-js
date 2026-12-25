import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JDApiClient } from '../src/index.js';
import { MYJDConnectionException } from '../src/exception.js';

function remoteApi(fetchImpl, extraOptions = {}) {
    const api = new JDApiClient({ fetch: fetchImpl, ...extraOptions });
    api._connectionType = 'remoteapi';
    api._connected = true;
    api._apiUrl = 'http://fake';
    return api;
}

function ridFromUrl(url) {
    return Number(new URL(url).searchParams.get('rid'));
}

test('parallel GET requests do not lose responses to rid races', async () => {
    const api = remoteApi(async (url) => {
        const rid = ridFromUrl(url);
        await new Promise((resolve) => setTimeout(resolve, 40));
        return new Response(JSON.stringify({ rid, data: [1] }), { status: 200 });
    });
    const [a, b] = await Promise.all([
        api.requestApi('/my/listdevices', 'GET', [['sessiontoken', 'x']]),
        api.requestApi('/my/listdevices', 'GET', [['sessiontoken', 'x']])
    ]);
    assert.deepEqual(a?.data, [1]);
    assert.deepEqual(b?.data, [1]);
});

test('GET network failure throws MYJDConnectionException instead of returning null', async () => {
    const api = remoteApi(async () => { throw new TypeError('network down'); });
    await assert.rejects(
        api.requestApi('/my/listdevices', 'GET', [['sessiontoken', 'x']]),
        MYJDConnectionException
    );
});

test('per-request AbortSignal cancels the fetch', async () => {
    let capturedSignal = null;
    const api = remoteApi((url, opts) => new Promise((resolve, reject) => {
        capturedSignal = opts.signal;
        opts.signal.addEventListener('abort', () => reject(opts.signal.reason));
    }));
    const controller = new AbortController();
    const pending = api.requestApi('/my/listdevices', 'GET', [['sessiontoken', 'x']], null, null, { signal: controller.signal });
    setTimeout(() => controller.abort(new Error('user cancelled')), 10);
    await assert.rejects(pending, MYJDConnectionException);
    assert.ok(capturedSignal);
    assert.equal(capturedSignal.aborted, true);
});
