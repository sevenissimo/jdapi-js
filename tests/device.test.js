import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as lib from '../src/index.js';
import { listEndpointPaths } from '../src/namespaces/endpoints.js';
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

test('getDevice caches handles and dispose unregisters them', async () => {
    const api = new lib.JDApiClient({ fetch: async () => { throw new Error('offline'); } });
    api._connectionType = 'remoteapi';
    api._connected = true;
    api._devices = [{ name: 'Fake', id: 'dev1', type: 'jd' }];
    const first = api.getDevice();
    assert.equal(api.getDevice(), first);
    assert.equal(api._deviceInstances.size, 1);
    first.dispose();
    assert.equal(api._deviceInstances.size, 0);
    const recreated = api.getDevice();
    assert.notEqual(recreated, first);
    assert.equal(api._deviceInstances.size, 1);
    await api.dispose();
    assert.equal(api._deviceInstances.size, 0);
});

function sweepArg(name) {
    if (/Ids$|UUIDs$/.test(name)) return [111];
    if (name === 'basicAuth' || name === 'data') return { probe: 1 };
    if (name === 'params' || name === 'query') return [{ probe: 1 }];
    if (/^(enable|enabled|force|value|icon|properties)$/.test(name)) return true;
    if (/Id$/.test(name)) return 222;
    return 'x';
}

test('every namespace method reaches device.action with a known endpoint path', async () => {
    const knownPaths = new Set(listEndpointPaths());
    const device = stubDevice();
    device.action = async (path, params) => { device.calls.push([path, params]); return { limit: false }; };
    const classNames = ['Accounts', 'System', 'JD', 'Update', 'Config', 'DownloadController',
        'Extension', 'Dialog', 'Linkgrabber', 'Downloads', 'Captcha', 'Reconnect', 'Toolbar'];
    for (const className of classNames) {
        const instance = new lib[className](device);
        for (const method of Object.getOwnPropertyNames(lib[className].prototype)) {
            if (method === 'constructor' || method.startsWith('_')) continue;
            const src = lib[className].prototype[method].toString();
            const inside = src.slice(src.indexOf('(') + 1, src.indexOf(')'));
            const args = inside.split(',').map((p) => sweepArg(p.split('=')[0].trim().replace(/^\.\.\./, '')));
            await instance[method](...args);
        }
    }
    assert.ok(device.calls.length >= 80, `expected many calls, got ${device.calls.length}`);
    for (const [path] of device.calls) {
        assert.ok(knownPaths.has(path), `unknown endpoint path: ${path}`);
    }
    const paths = device.calls.map(([path]) => path);
    assert.ok(paths.includes('/linkgrabberv2/addLinks'));
    assert.ok(paths.includes('/linkgrabberv2/getPackageCount'));
    assert.ok(paths.includes('/linkgrabberv2/help'));
});
