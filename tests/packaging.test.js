import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const root = new URL('..', import.meta.url).pathname;

test('packed tarball works for ESM import, subpaths and CJS require', async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jdapi-pack-'));
    try {
        const { stdout } = await execFileAsync('npm', ['pack', '--pack-destination', tmp], { cwd: root });
        const tarballName = stdout.trim().split('\n').pop().trim();
        const tarball = path.join(tmp, tarballName);
        assert.ok(fs.existsSync(tarball), `tarball created: ${tarballName}`);

        const consumer = path.join(tmp, 'consumer');
        const jdapiDir = path.join(consumer, 'node_modules', '@sevenissimo', 'jdapi');
        fs.mkdirSync(jdapiDir, { recursive: true });
        fs.writeFileSync(path.join(consumer, 'package.json'), '{"type":"module"}\n');
        await execFileAsync('tar', ['-xzf', tarball, '--strip-components=1', '-C', jdapiDir]);

        fs.writeFileSync(path.join(consumer, 'check.mjs'), `
            import * as root from '@sevenissimo/jdapi';
            import * as nodeEntry from '@sevenissimo/jdapi/node';
            import * as browserEntry from '@sevenissimo/jdapi/browser';
            for (const [label, m] of [['root', root], ['node', nodeEntry], ['browser', browserEntry]]) {
                if (typeof m.JDApiClient !== 'function') throw new Error(label + ': JDApiClient missing');
                if (typeof m.MYJDApiException !== 'function') throw new Error(label + ': MYJDApiException missing');
            }
            console.log('ESM-OK');
        `);
        fs.writeFileSync(path.join(consumer, 'check.cjs'), `
            const m = require('@sevenissimo/jdapi');
            if (typeof m.JDApiClient !== 'function') throw new Error('require: JDApiClient missing');
            console.log('CJS-OK');
        `);

        const esm = await execFileAsync(process.execPath, ['check.mjs'], { cwd: consumer });
        assert.match(esm.stdout, /ESM-OK/);
        const cjs = await execFileAsync(process.execPath, ['check.cjs'], { cwd: consumer });
        assert.match(cjs.stdout, /CJS-OK/);
    } finally {
        fs.rmSync(tmp, { recursive: true, force: true });
    }
});
