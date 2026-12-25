import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { MyJDApi } from '../src/index.js';
import { MYJDApiException, MYJDDecodeException, MYJDConnectionException } from '../src/exception.js';
import { createFakeServer } from './fake-server.mjs';

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });

async function connectedApi(fake) {
    globalThis.fetch = fake.fetch;
    const api = new MyJDApi();
    await api.connect(fake.email, fake.password);
    return api;
}

test('connect after directConnect restores cloud url and content type', async () => {
    const fake = createFakeServer();
    globalThis.fetch = fake.fetch;
    const api = new MyJDApi();
    await api.directConnect('127.0.0.1', 3128);
    assert.equal(api._apiUrl, 'http://127.0.0.1:3128');
    await api.connect(fake.email, fake.password);
    assert.equal(api._apiUrl, 'https://api.jdownloader.org');
    assert.equal(api._contentType, 'application/aesjson-jd; charset=utf-8');
    assert.equal(api.getConnectionType(), 'myjd');
});

test('adapted params keep null, undefined and literal "null" distinct', async () => {
    const fake = createFakeServer();
    const api = await connectedApi(fake);
    const device = api.getDevice();
    await device.action('/test/echo', [
        null, undefined, 'null', { password: 'null' }, 42, true, [1, null]
    ]);
    const echo = fake.captured.find((c) => c.path === '/test/echo');
    assert.deepEqual(echo.params, [
        null, null, 'null', '{"password":"null"}', '42', 'true', ['1', null]
    ]);
});

test('api errors do not leak request data such as passwords', async () => {
    const fake = createFakeServer({
        handler: (path) => path === '/accountsV2/addAccount'
            ? { error: { src: 'DEVICE', type: 'BAD_PARAMETERS' } } : true
    });
    const api = await connectedApi(fake);
    const device = api.getDevice();
    await assert.rejects(
        device.accounts.addAccount('some.hoster', 'user', 'SENTINEL_SECRET_12345'),
        (error) => {
            assert.ok(error instanceof MYJDApiException);
            assert.ok(!error.message.includes('SENTINEL_SECRET_12345'));
            return true;
        }
    );
});

test('large payloads round-trip through encryption', async () => {
    const fake = createFakeServer();
    const api = await connectedApi(fake);
    const device = api.getDevice();
    const big = 'x'.repeat(200000);
    await device.action('/test/echo', [big]);
    const echo = fake.captured.find((c) => c.path === '/test/echo');
    assert.equal(echo.params[0], big);
});

test('reconnect with malformed session token throws decode exception', async () => {
    const fake = createFakeServer({ reconnectSessionToken: 'zz-not-hex' });
    const api = await connectedApi(fake);
    await assert.rejects(api.reconnect(), MYJDDecodeException);
});

test('session secrets are not exposed by JSON serialization', async () => {
    const fake = createFakeServer();
    const api = await connectedApi(fake);
    const serialized = JSON.stringify(api);
    assert.ok(!serialized.includes('00112233445566778899aabbccddeeff'));
    assert.ok(!serialized.includes('regain-token-value'));
});

test('connect without crypto.subtle fails with a clear connection exception', async () => {
    const fake = createFakeServer();
    globalThis.fetch = fake.fetch;
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'crypto');
    Object.defineProperty(globalThis, 'crypto', { value: undefined, configurable: true });
    try {
        const api = new MyJDApi();
        await assert.rejects(api.connect(fake.email, fake.password), MYJDConnectionException);
    } finally {
        if (descriptor) Object.defineProperty(globalThis, 'crypto', descriptor);
    }
});
