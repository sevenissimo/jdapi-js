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

test('failed directConnect ping leaves the client disconnected', async () => {
    const api = new JDApiClient({ fetch: async () => { throw new Error('network down'); } });
    await assert.rejects(api.directConnect('127.0.0.1', 3128), MYJDConnectionException);
    assert.equal(api.isConnected(), false);
});

test('directConnect ping with mismatched rid throws connection exception, not TypeError', async () => {
    const api = new JDApiClient({
        fetch: async () => new Response(JSON.stringify({ rid: 123, data: 'pong' }), { status: 200 })
    });
    await assert.rejects(api.directConnect('127.0.0.1', 3128), MYJDConnectionException);
    assert.equal(api.isConnected(), false);
});

test('directConnect rejects invalid ip and port before any fetch', async () => {
    let fetchCalls = 0;
    const fetchImpl = async () => { fetchCalls++; throw new Error('must not fetch'); };
    for (const [ip, port] of [
        ['127.0.0.1/evil', 3128], ['user@127.0.0.1', 3128], ['bad host', 3128], ['', 3128],
        ['127.0.0.1', 0], ['127.0.0.1', 65536], ['127.0.0.1', -1], ['127.0.0.1', 3.5], ['127.0.0.1', 'abc']
    ]) {
        const api = new JDApiClient({ fetch: fetchImpl });
        await assert.rejects(api.directConnect(ip, port), TypeError, `${ip}:${port}`);
    }
    assert.equal(fetchCalls, 0);
});

test('constructor rejects non-https or malformed baseUrl and strips trailing slash', async () => {
    assert.throws(() => new JDApiClient({ baseUrl: 'http://api.jdownloader.org' }), TypeError);
    assert.throws(() => new JDApiClient({ baseUrl: 'not a url' }), TypeError);
    const api = new JDApiClient({ baseUrl: 'https://api.jdownloader.org/' });
    assert.equal(api._baseUrl, 'https://api.jdownloader.org');
});

test('caller AbortSignal still cancels when AbortSignal.any is unavailable', async () => {
    const originalAny = AbortSignal.any;
    let capturedSignal = null;
    const api = remoteApi((url, opts) => new Promise((resolve, reject) => {
        capturedSignal = opts.signal;
        opts.signal.addEventListener('abort', () => reject(opts.signal.reason));
    }));
    const controller = new AbortController();
    try {
        delete AbortSignal.any;
        const pending = api.requestApi('/my/listdevices', 'GET', [['sessiontoken', 'x']], null, null, { signal: controller.signal });
        setTimeout(() => controller.abort(new Error('user cancelled')), 10);
        let timer;
        const outcome = await Promise.race([
            pending.then(() => 'resolved', () => 'rejected'),
            new Promise((resolve) => { timer = setTimeout(() => resolve('timeout'), 2000); })
        ]);
        clearTimeout(timer);
        assert.equal(outcome, 'rejected');
        assert.ok(capturedSignal?.aborted);
    } finally {
        AbortSignal.any = originalAny;
    }
});

test('requests still work when AbortSignal.timeout is unavailable', async () => {
    const originalTimeout = AbortSignal.timeout;
    let fetchCalls = 0;
    const api = remoteApi(async (url) => {
        fetchCalls++;
        return new Response(JSON.stringify({ rid: ridFromUrl(url), data: [1] }), { status: 200 });
    });
    try {
        delete AbortSignal.timeout;
        const result = await api.requestApi('/my/listdevices', 'GET', [['sessiontoken', 'x']]);
        assert.deepEqual(result.data, [1]);
        assert.equal(fetchCalls, 1);
    } finally {
        AbortSignal.timeout = originalTimeout;
    }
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
