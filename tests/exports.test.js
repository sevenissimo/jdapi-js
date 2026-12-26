import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as lib from '../src/index.js';

test('entry point re-exports exceptions and constants', () => {
    for (const name of [
        'MYJDException', 'MYJDApiException', 'MYJDConnectionException',
        'MYJDDecodeException', 'MYJDDeviceNotFoundException',
        'MYJDAuthFailedException', 'MYJDUnknownException'
    ]) {
        assert.equal(typeof lib[name], 'function', name + ' should be exported');
    }
    assert.equal(lib.EXCEPTION_AUTH_FAILED, 'AUTH_FAILED');
    assert.equal(lib.EXCEPTION_MYJD, 'MYJD');
});

test('package self-import resolves to the ESM build', async () => {
    const pkg = await import('@sevenissimo/jdapi');
    assert.equal(typeof pkg.JDApiClient, 'function');
    assert.equal(typeof pkg.MYJDApiException, 'function');
});

test('browser and node subpath entries resolve', async () => {
    const browser = await import('@sevenissimo/jdapi/browser');
    assert.equal(typeof browser.JDApiClient, 'function');
    const node = await import('@sevenissimo/jdapi/node');
    assert.equal(typeof node.JDApiClient, 'function');
});

test('generated declarations include every public runtime method and JDDevice fields', async () => {
    const fs = await import('node:fs');
    const dts = fs.readFileSync(new URL('../dist/index.d.ts', import.meta.url), 'utf8');
    const blockOf = (name) => {
        const m = dts.match(new RegExp(`declare class ${name}(?: extends \\w+)? \\{([\\s\\S]*?)\\n\\}`));
        assert.ok(m, `d.ts declares class ${name}`);
        return m[1];
    };
    const classNames = ['JDApiClient', 'JDDevice', 'Accounts', 'System', 'JD', 'Update', 'Config',
        'DownloadController', 'Extension', 'Dialog', 'Linkgrabber', 'Downloads', 'Captcha',
        'Reconnect', 'Toolbar', 'MYJDException', 'MYJDApiException'];
    for (const name of classNames) {
        const cls = lib[name];
        const block = blockOf(name);
        const methods = Object.getOwnPropertyNames(cls.prototype)
            .filter((m) => m !== 'constructor' && !m.startsWith('_'));
        for (const method of methods) {
            assert.ok(block.includes(`${method}(`), `${name}.${method} missing from d.ts`);
        }
        const statics = Object.getOwnPropertyNames(cls)
            .filter((m) => !['length', 'name', 'prototype'].includes(m) && !m.startsWith('_'));
        for (const method of statics) {
            assert.ok(block.includes(`static ${method}(`), `${name}.${method} (static) missing from d.ts`);
        }
    }
    const jdDeviceBlock = blockOf('JDDevice');
    for (const field of ['name', 'deviceId', 'deviceType', 'myJD', 'accounts', 'config', 'linkgrabber',
        'captcha', 'downloads', 'toolbar', 'downloadcontroller', 'extensions', 'jd', 'dialogs',
        'reconnect', 'update', 'system']) {
        assert.ok(jdDeviceBlock.includes(`${field}:`), `JDDevice.${field} missing from d.ts`);
    }
});

test('generated type declarations cover the public API', async () => {
    const fs = await import('node:fs');
    const dts = fs.readFileSync(new URL('../dist/index.d.ts', import.meta.url), 'utf8');
    assert.match(dts, /declare class JDApiClient/);
    assert.match(dts, /connect\(/);
    assert.match(dts, /declare class JDDevice/);
    assert.match(dts, /EXCEPTION_AUTH_FAILED/);
});
