import crypto from 'node:crypto';

function sha256(...parts) {
    return crypto.createHash('sha256').update(Buffer.concat(parts.map((p) => Buffer.isBuffer(p) ? p : Buffer.from(p, 'utf8')))).digest();
}

function encryptWithToken(token, plaintext) {
    const cipher = crypto.createCipheriv('aes-128-cbc', token.subarray(16), token.subarray(0, 16));
    return Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]).toString('base64');
}

function decryptWithToken(token, base64) {
    const decipher = crypto.createDecipheriv('aes-128-cbc', token.subarray(16), token.subarray(0, 16));
    return Buffer.concat([decipher.update(Buffer.from(base64, 'base64')), decipher.final()]).toString('utf8');
}

/**
 * Minimal fake My.JDownloader server speaking the real wire protocol
 * (SHA-256 secrets, HMAC ignored, AES-128-CBC tokens), used as the
 * public-interface seam for protocol tests. No implementation code
 * from src/ is reused here.
 */
export function createFakeServer(options = {}) {
    const email = options.email ?? 'user@example.com';
    const password = options.password ?? 'secret-password';
    const sessionToken = options.sessionToken ?? '00112233445566778899aabbccddeeff';
    const devices = options.devices ?? [{ name: 'Fake', id: 'dev1', type: 'jd' }];
    const captured = [];
    let sessionValid = true;

    let loginSecret = sha256(email.toLowerCase(), password, 'server');
    let deviceSecret = sha256(email.toLowerCase(), password, 'device');
    let serverToken = sha256(loginSecret, Buffer.from(sessionToken, 'hex'));
    let deviceToken = sha256(deviceSecret, Buffer.from(sessionToken, 'hex'));

    const encryptedJson = (token, obj) => new Response(encryptWithToken(token, JSON.stringify(obj)), { status: 200 });

    async function fetch(url, fetchOptions = {}) {
        const parsed = new URL(url);
        const path = parsed.pathname;
        const method = fetchOptions.method ?? 'GET';

        if (method === 'GET' && path === '/device/ping') {
            const rid = Number(parsed.searchParams.get('rid'));
            return new Response(JSON.stringify({ data: 'pong', rid }), { status: 200 });
        }
        if (method === 'GET' && path === '/my/connect') {
            const rid = Number(parsed.searchParams.get('rid'));
            return encryptedJson(loginSecret, { sessiontoken: sessionToken, regaintoken: 'regain-token-value', rid });
        }
        if (method === 'GET' && path === '/my/listdevices') {
            const rid = Number(parsed.searchParams.get('rid'));
            return encryptedJson(serverToken, { list: devices, rid });
        }
        if (method === 'GET' && path === '/my/reconnect') {
            if (options.reconnectError || !sessionValid) {
                return new Response(JSON.stringify(options.reconnectError ?? { src: 'MYJD', type: 'SESSION' }), { status: 500 });
            }
            const rid = Number(parsed.searchParams.get('rid'));
            const newSession = options.reconnectSessionToken ?? 'ffeeddccbbaa99887766554433221100';
            const response = encryptedJson(serverToken, { sessiontoken: newSession, regaintoken: 'regain-token-value-2', rid });
            const sessionBytes = /^[0-9a-fA-F]*$/.test(newSession) && newSession.length % 2 === 0
                ? Buffer.from(newSession, 'hex') : Buffer.alloc(16);
            serverToken = sha256(serverToken, sessionBytes);
            deviceToken = sha256(deviceSecret, sessionBytes);
            return response;
        }
        if (method === 'GET' && path === '/my/disconnect') {
            const rid = Number(parsed.searchParams.get('rid'));
            const response = encryptedJson(serverToken, { rid });
            if (options.invalidateOnDisconnect) sessionValid = false;
            return response;
        }
        if (method === 'POST') {
            const bodyText = decryptWithToken(deviceToken, fetchOptions.body);
            const body = JSON.parse(bodyText);
            captured.push({ path: body.url, params: body.params, raw: bodyText });
            const handlerResult = options.handler?.(body.url, body.params);
            if (handlerResult && handlerResult.error) {
                return new Response(JSON.stringify(handlerResult.error), { status: 500 });
            }
            return encryptedJson(deviceToken, { data: handlerResult ?? true, rid: body.rid });
        }
        if (method === 'GET') {
            const rid = Number(parsed.searchParams.get('rid'));
            return encryptedJson(deviceToken, { data: {}, rid });
        }
        throw new Error('unexpected fake request ' + method + ' ' + path);
    }

    return { fetch, captured, email, password };
}
