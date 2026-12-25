import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { MyJDApi } from '../src/index.js';
import { MYJDConnectionException } from '../src/exception.js';

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });

function remoteApi() {
    const api = new MyJDApi();
    api._connectionType = 'remoteapi';
    api._connected = true;
    api._apiUrl = 'http://fake';
    return api;
}

function ridFromUrl(url) {
    return Number(new URL(url).searchParams.get('rid'));
}

test('parallel GET requests do not lose responses to rid races', async () => {
    const api = remoteApi();
    globalThis.fetch = async (url) => {
        const rid = ridFromUrl(url);
        await new Promise((resolve) => setTimeout(resolve, 40));
        return new Response(JSON.stringify({ rid, data: [1] }), { status: 200 });
    };
    const [a, b] = await Promise.all([
        api.requestApi('/my/listdevices', 'GET', [['sessiontoken', 'x']]),
        api.requestApi('/my/listdevices', 'GET', [['sessiontoken', 'x']])
    ]);
    assert.deepEqual(a, { rid: a.rid, data: [1] });
    assert.deepEqual(b?.data, [1]);
});

test('GET network failure throws MYJDConnectionException instead of returning null', async () => {
    const api = remoteApi();
    globalThis.fetch = async () => { throw new TypeError('network down'); };
    await assert.rejects(
        api.requestApi('/my/listdevices', 'GET', [['sessiontoken', 'x']]),
        MYJDConnectionException
    );
});
