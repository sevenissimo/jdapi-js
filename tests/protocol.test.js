import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { JDApiClient } from '../src/index.js';
import { MYJDApiException, MYJDDecodeException, MYJDConnectionException, MYJDSessionException } from '../src/exception.js';
import { createFakeServer } from './fake-server.mjs';

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });

async function connectedApi(fake, options = {}) {
    const api = new JDApiClient({ fetch: fake.fetch, ...options });
    await api.connect(fake.email, fake.password);
    return api;
}

test('connect after directConnect restores cloud url and content type', async () => {
    const fake = createFakeServer();
    const api = new JDApiClient({ fetch: fake.fetch });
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
    const originalToken = api.getSessionToken();
    await assert.rejects(api.reconnect(), MYJDDecodeException);
    assert.equal(api.getSessionToken(), originalToken);
});

test('connect with malformed session token throws and stays disconnected', async () => {
    const fake = createFakeServer({ sessionToken: 'zz-not-hex' });
    const api = new JDApiClient({ fetch: fake.fetch });
    await assert.rejects(api.connect(fake.email, fake.password), MYJDDecodeException);
    assert.equal(api.isConnected(), false);
});

test('session secrets are not exposed by JSON serialization', async () => {
    const fake = createFakeServer();
    const api = await connectedApi(fake);
    const serialized = JSON.stringify(api);
    assert.ok(!serialized.includes('00112233445566778899aabbccddeeff'));
    assert.ok(!serialized.includes('regain-token-value'));
});

test('exportSession/restoreSession round-trip rotates tokens and device actions keep working', async () => {
    const fake = createFakeServer();
    const api = await connectedApi(fake);
    const exported = api.exportSession();

    assert.equal(exported.version, 1);
    assert.deepEqual(Object.keys(exported).sort(), ['deviceSecret', 'regainToken', 'serverEncryptionToken', 'sessionToken', 'version']);
    assert.deepEqual(JSON.parse(JSON.stringify(exported)), exported);
    assert.ok(!JSON.stringify(exported).includes(fake.password));

    const restored = new JDApiClient({ fetch: fake.fetch });
    const response = await restored.restoreSession(exported);
    assert.equal(restored.isConnected(), true);
    assert.equal(restored.getSessionToken(), response.sessiontoken);
    assert.notEqual(restored.getSessionToken(), exported.sessionToken);

    const device = restored.getDevice();
    await device.action('/test/echo', [1]);
    const echo = fake.captured.find((c) => c.path === '/test/echo');
    assert.deepEqual(echo.params, ['1']);

    const restoredAgain = new JDApiClient({ fetch: fake.fetch });
    await restoredAgain.restoreSession(restored.exportSession());
    assert.equal(restoredAgain.isConnected(), true);
    await restoredAgain.getDevice().action('/test/echo', [2]);
});

test('restoreSession rejects invalid or unknown data and stays disconnected', async () => {
    const fake = createFakeServer();
    const api = await connectedApi(fake);
    const exported = api.exportSession();
    const invalidCases = [
        null,
        [],
        { ...exported, version: 2 },
        { ...exported, regainToken: '' },
        { ...exported, serverEncryptionToken: 'zz-not-hex' },
        { ...exported, deviceSecret: exported.deviceSecret.slice(0, 32) },
        { ...exported, sessionToken: 12345 }
    ];
    for (const data of invalidCases) {
        const client = new JDApiClient({ fetch: fake.fetch });
        await assert.rejects(client.restoreSession(data));
        assert.equal(client.isConnected(), false);
        assert.equal(client.getSessionToken(), null);
    }
});

test('restoreSession with expired session throws session exception and stays disconnected', async () => {
    const fake = createFakeServer({ reconnectError: { src: 'MYJD', type: 'SESSION' } });
    const api = await connectedApi(fake);
    const exported = api.exportSession();
    const client = new JDApiClient({ fetch: fake.fetch });
    await assert.rejects(client.restoreSession(exported), MYJDSessionException);
    assert.equal(client.isConnected(), false);
    assert.equal(client.getSessionToken(), null);
});

test('exported data no longer restores after disconnect', async () => {
    const fake = createFakeServer({ invalidateOnDisconnect: true });
    const api = await connectedApi(fake);
    const exported = api.exportSession();
    await api.disconnect();
    assert.throws(() => api.exportSession(), MYJDConnectionException);
    const client = new JDApiClient({ fetch: fake.fetch });
    await assert.rejects(client.restoreSession(exported), MYJDSessionException);
    assert.equal(client.isConnected(), false);
});

test('exportSession without an established cloud session throws', async () => {
    const api = new JDApiClient({ fetch: async () => { throw new Error('offline'); } });
    assert.throws(() => api.exportSession(), MYJDConnectionException);
});

test('connect without crypto.subtle fails with a clear connection exception', async () => {
    const fake = createFakeServer();
    const api = new JDApiClient({ fetch: fake.fetch, crypto: undefined });
    await assert.rejects(api.connect(fake.email, fake.password), MYJDConnectionException);
});

test('connectCloud and connectDirect factories keep endpoint state separate', async () => {
    const fake = createFakeServer();
    const api = new JDApiClient({ fetch: fake.fetch });
    await api.connectDirect('127.0.0.1', 3128);
    assert.equal(api.getConnectionType(), 'remoteapi');
    await api.connectCloud(fake.email, fake.password);
    assert.equal(api.getConnectionType(), 'myjd');
    assert.equal(api._apiUrl, 'https://api.jdownloader.org');
    await api.connectDirect('127.0.0.1', 3128);
    assert.equal(api.getConnectionType(), 'remoteapi');
    assert.equal(api._apiUrl, 'http://127.0.0.1:3128');
    assert.equal(api._sessionToken, null);
});

test('onSessionExpired hook fires on SESSION api errors', async () => {
    const fake = createFakeServer({
        handler: (path) => path === '/test/echo'
            ? { error: { src: 'MYJD', type: 'SESSION' } } : true
    });
    let calls = 0;
    const api = await connectedApi(fake, { onSessionExpired: () => { calls++; } });
    const device = api.getDevice();
    await assert.rejects(device.action('/test/echo', []));
    assert.equal(calls, 1);
});

test('onSessionExpired hook can call reconnect without deadlocking the request queue', async () => {
    const fake = createFakeServer({
        handler: (path) => path === '/test/echo'
            ? { error: { src: 'MYJD', type: 'SESSION' } } : true
    });
    let api;
    api = new JDApiClient({
        fetch: fake.fetch,
        onSessionExpired: async () => { await api.reconnect(); }
    });
    await api.connect(fake.email, fake.password);
    const device = api.getDevice();
    const actionPromise = device.action('/test/echo', []);
    let timer;
    const outcome = await Promise.race([
        actionPromise.then(() => 'resolved', (e) => e),
        new Promise((resolve) => { timer = setTimeout(() => resolve('timeout'), 3000); })
    ]);
    clearTimeout(timer);
    assert.notEqual(outcome, 'timeout', 'hook deadlocked the request queue');
    assert.ok(outcome instanceof MYJDApiException);
    assert.match(outcome.message, /SESSION/);
    assert.equal(api.isConnected(), true);
});

test('decrypt failure on a successful response throws decode exception, not raw DOMException', async () => {
    const api = new JDApiClient({ fetch: async () => new Response('!!!not-base64!!!', { status: 200 }) });
    api._connected = true;
    api._serverEncryptionToken = new Uint8Array(32).fill(7).buffer;
    api._deviceEncryptionToken = new Uint8Array(32).fill(9).buffer;
    await assert.rejects(
        api.requestApi('/linkgrabberv2/help', 'GET', [], '/t_session_device'),
        MYJDDecodeException
    );
});

test('dispose is idempotent and blocks further requests', async () => {
    const fake = createFakeServer();
    const api = await connectedApi(fake);
    await api.dispose();
    await api.dispose();
    assert.equal(api.isConnected(), false);
    await assert.rejects(
        api.requestApi('/my/listdevices', 'GET', [['sessiontoken', 'x']]),
        MYJDConnectionException
    );
});

test('device dispose blocks further actions', async () => {
    const fake = createFakeServer();
    const api = await connectedApi(fake);
    const device = api.getDevice();
    device.dispose();
    device.dispose();
    await assert.rejects(device.action('/test/echo', []), MYJDConnectionException);
});
