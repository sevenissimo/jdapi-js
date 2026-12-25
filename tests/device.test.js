import { test } from 'node:test';
import assert from 'node:assert/strict';
import { System, Accounts, JDDevice, JD } from '../src/index.js';

function stubDevice() {
    const calls = [];
    return {
        calls,
        action: async (path, params) => { calls.push([path, params]); return true; }
    };
}

test('shutdownOS passes force as a parameter', async () => {
    const device = stubDevice();
    const system = new System(device);
    for (const force of [true, false]) {
        await system.shutdownOS(force);
    }
    assert.deepEqual(device.calls, [
        ['/system/shutdownOS', [true]],
        ['/system/shutdownOS', [false]]
    ]);
});

test('updateBasicAuth passes the object as single parameter', async () => {
    const device = stubDevice();
    const accounts = new Accounts(device);
    const basicAuth = { id: 1, username: 'user2' };
    await accounts.updateBasicAuth(basicAuth);
    assert.deepEqual(device.calls, [['/accountsV2/updateBasicAuth', [basicAuth]]]);
});

test('device exposes jd controller for getCoreRevision', async () => {
    const fakeJd = {
        getConnectionType: () => 'remoteapi',
        getSessionToken: () => 'token'
    };
    const device = new JDDevice(fakeJd, { name: 'Fake', id: 'dev1', type: 'jd' });
    assert.ok(device.jd instanceof JD);
    const calls = [];
    device.action = async (path, params) => { calls.push([path, params]); return 50639; };
    assert.equal(await device.jd.getCoreRevision(), 50639);
    assert.equal(calls[0][0], '/jd/getCoreRevision');
});

test('config list passes params through, null becomes empty list', async () => {
    const device = new JDDevice(
        { getConnectionType: () => 'remoteapi', getSessionToken: () => 'token' },
        { name: 'Fake', id: 'dev1', type: 'jd' }
    );
    const calls = [];
    device.action = async (path, params) => { calls.push([path, params]); return []; };
    await device.config.list();
    await device.config.list([{ pattern: 'x' }]);
    assert.deepEqual(calls, [
        ['/config/list', []],
        ['/config/list', [{ pattern: 'x' }]]
    ]);
});

test('background direct-connection refresh failure does not reject unhandled', async () => {
    let unhandled = null;
    const onUnhandled = (reason) => { unhandled = reason; };
    process.on('unhandledRejection', onUnhandled);
    try {
        const fakeJd = {
            getConnectionType: () => 'myjd',
            getSessionToken: () => 'token',
            requestApi: async () => { throw new Error('refresh boom'); }
        };
        const device = new JDDevice(fakeJd, { name: 'Fake', id: 'dev1', type: 'jd' });
        assert.ok(device);
        await new Promise((resolve) => setTimeout(resolve, 30));
        assert.equal(unhandled, null);
    } finally {
        process.off('unhandledRejection', onUnhandled);
    }
});
