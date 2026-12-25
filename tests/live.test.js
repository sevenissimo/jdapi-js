import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MyJDApi } from '../src/index.js';

// Live tests run only on demand against a playground JDownloader instance:
//   JD_LIVE=1 JD_CREDS_FILE=/path/to/MyJDownloaderSettings.json npm run test:live
// or with JD_TEST_EMAIL / JD_TEST_PASSWORD in the environment.
const enabled = process.env.JD_LIVE === '1';

function credentials() {
    if (process.env.JD_TEST_EMAIL && process.env.JD_TEST_PASSWORD) {
        return { email: process.env.JD_TEST_EMAIL, password: process.env.JD_TEST_PASSWORD };
    }
    const settings = JSON.parse(fs.readFileSync(process.env.JD_CREDS_FILE, 'utf8'));
    return { email: settings.email, password: settings.password };
}

test('live playground end-to-end', { skip: !enabled }, async () => {
    const { email, password } = credentials();
    const api = new MyJDApi();
    await api.connect(email, password);
    try {
        api._timeout = 60000; // /config/list legitimately takes several seconds
        const devices = api.listDevices();
        assert.ok(Array.isArray(devices) && devices.length > 0, 'at least one device');

        const device = api.getDevice();

        const coreRevision = await device.jd.getCoreRevision();
        assert.equal(typeof coreRevision, 'number');

        const results = await Promise.allSettled([
            device.downloads.queryPackages(),
            device.downloads.queryLinks(),
            device.downloadcontroller.getSpeedInBytes(),
            device.jd.getCoreRevision(),
            device.linkgrabber.queryPackages()
        ]);
        assert.deepEqual(results.map((r) => r.status), ['fulfilled', 'fulfilled', 'fulfilled', 'fulfilled', 'fulfilled']);

        const entries = await device.config.list();
        assert.ok(Array.isArray(entries) && entries.length > 0, 'config entries');

        const authId = await device.accounts.addBasicAuth('HTTP', 'example.com', 'jdtestuser', 'jdtestpass');
        try {
            const list = await device.accounts.listBasicAuth();
            const entry = list.find((e) => e.id === authId);
            assert.ok(entry, 'basic auth entry created');
            await device.accounts.updateBasicAuth({ ...entry, username: 'jdtestuser2' });
            const updated = await device.accounts.listBasicAuth();
            assert.equal(updated.find((e) => e.id === authId)?.username, 'jdtestuser2');
        } finally {
            await device.accounts.removeBasicAuths([authId]);
        }

        await assert.rejects(
            device.downloads.setEnabled('SENTINEL_SECRET_12345', [], []),
            (error) => !error.message.includes('SENTINEL_SECRET_12345')
        );
    } finally {
        await api.disconnect();
    }
});
