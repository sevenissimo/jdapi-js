import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createClient, createSessionStore } from '../src/index.js';
import { createFakeServer } from './fake-server.mjs';

function memoryStorage() {
    const data = {};
    return {
        data,
        getItem: (key) => (key in data ? data[key] : null),
        setItem: (key, value) => { data[key] = String(value); },
        removeItem: (key) => { delete data[key]; }
    };
}

test('createClient connects, remembers the selected device, and disposes', async () => {
    const fake = createFakeServer();
    const storage = memoryStorage();
    const store = createSessionStore(storage);
    const client = createClient({ fetch: fake.fetch, sessionStore: store });

    await client.connect(fake.email, fake.password);
    const device = client.getDevice();
    assert.equal(device.name, 'Fake');
    assert.deepEqual(store.load(), { email: fake.email, deviceId: 'dev1', deviceName: 'Fake' });

    const client2 = createClient({ fetch: fake.fetch, sessionStore: store });
    await client2.connect(fake.email, fake.password);
    assert.equal(client2.getDevice().deviceId, 'dev1');

    await client.dispose();
    await client.dispose();
    assert.equal(client.api.isConnected(), false);
});

test('explicit device selection wins over remembered id, stale remembered id falls back to first device', async () => {
    const fake = createFakeServer({
        devices: [
            { name: 'Fake', id: 'dev1', type: 'jd' },
            { name: 'Second', id: 'dev2', type: 'jd' }
        ]
    });
    const storage = memoryStorage();
    const store = createSessionStore(storage);
    store.save({ email: fake.email, deviceId: 'dev1', deviceName: 'Fake' });
    const client = createClient({ fetch: fake.fetch, sessionStore: store });
    await client.connect(fake.email, fake.password);

    assert.equal(client.getDevice('Second').deviceId, 'dev2');

    store.save({ email: fake.email, deviceId: 'stale-id', deviceName: 'Gone' });
    assert.equal(client.getDevice('Second').deviceId, 'dev2');
    store.save({ email: fake.email, deviceId: 'stale-id', deviceName: 'Gone' });
    const fallback = client.getDevice();
    assert.equal(fallback.deviceId, 'dev1');
    assert.equal(store.load().deviceId, 'dev1');
    await client.dispose();
});

test('global bundle exposes the JDApi namespace with all exports', () => {
    const code = fs.readFileSync(new URL('../dist/jdapi.global.js', import.meta.url), 'utf8');
    const sandbox = { TextEncoder, TextDecoder, console };
    vm.runInNewContext(code, sandbox);
    assert.equal(typeof sandbox.JDApi.JDApiClient, 'function');
    assert.equal(typeof sandbox.JDApi.createClient, 'function');
    assert.equal(typeof sandbox.JDApi.MYJDApiException, 'function');
});
