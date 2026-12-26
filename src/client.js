import {
    MYJDApiException,
    MYJDConnectionException,
    MYJDDecodeException,
    MYJDDeviceNotFoundException,
    MYJDSessionException,
    MYJDTokenInvalidException
} from './exception.js';
import { JDDevice } from './device.js';
import {
    ENC,
    bufferToHex,
    concatBuffers,
    hexToBuffer,
    sha256Digest,
    hmacSha256Hex,
    aesEncrypt,
    aesDecrypt
} from './crypto.js';
import { RequestQueue, fetchWithTimeout } from './transport.js';
import { ENDPOINTS } from './namespaces/endpoints.js';
import { adaptParamsForRequest, buildRequestBody, buildDirectApiUrl } from './protocol.js';

/**
 * @class
 * @description The main client class for interacting with the MyJDownloader API.
 * It manages authentication, encryption keys, sessions, and device discovery.
 */
export class JDApiClient {
    /**
     * @constructor
     * @param {Object} [options] - Optional injected dependencies and configuration.
     * @param {Function} [options.fetch] - Fetch implementation (defaults to the global fetch).
     * @param {Crypto} [options.crypto] - WebCrypto implementation (defaults to the global crypto).
     * @param {string} [options.baseUrl] - Cloud API base URL.
     * @param {number} [options.timeoutMs] - Per-request timeout in milliseconds.
     * @param {string} [options.appKey] - Application key.
     * @param {Object} [options.logger] - Logger with optional debug/warn/error methods.
     * @param {Function} [options.onSessionExpired] - Hook invoked on SESSION/TOKEN_INVALID api errors.
     */
    constructor(options = {}) {
        /** @type {Function} */
        this._fetchImpl = options.fetch ?? ((url, opts) => globalThis.fetch(url, opts));
        /** @type {Crypto} */
        this._cryptoImpl = 'crypto' in options ? options.crypto : globalThis.crypto;
        /** @type {Object | null} */
        this._logger = options.logger ?? null;
        /** @type {Function | null} */
        this._onSessionExpired = options.onSessionExpired ?? null;
        /** @type {Set<JDDevice>} Device handles created by this client, for dispose(). */
        this._deviceInstances = new Set();
        /** @type {Map<string, JDDevice>} Live device handles by device id. */
        this._deviceCache = new Map();
        /** @type {boolean} */
        this._disposed = false;
        /** @type {number} */
        this._requestId = Date.now();
        /** @type {string} */
        this._baseUrl = (() => {
            const raw = options.baseUrl ?? "https://api.jdownloader.org";
            let parsed;
            try {
                parsed = new URL(raw);
            } catch (e) {
                throw new TypeError('Invalid baseUrl');
            }
            if (parsed.protocol !== 'https:') {
                throw new TypeError('baseUrl must use https');
            }
            return parsed.href.replace(/\/+$/, '');
        })();
        /** @type {string} */
        this._apiUrl = this._baseUrl;
        /** @type {string} */
        this._appKey = options.appKey ?? "http://git.io/vmcsk";
        /** @type {string} */
        this._contentType = "application/aesjson-jd; charset=utf-8";
        /** @type {number} */
        this._apiVersion = 1;
        /** @type {Object[] | null} */
        this._devices = null;
        // Secrets and tokens are non-enumerable so serializing the client cannot leak them.
        for (const secretField of ['_loginSecret', '_deviceSecret', '_sessionToken', '_regainToken', '_serverEncryptionToken', '_deviceEncryptionToken']) {
            Object.defineProperty(this, secretField, { value: null, writable: true, configurable: true, enumerable: false });
        }
        /** @type {boolean} */
        this._connected = false;
        /** @type {number} */
        this._timeout = options.timeoutMs ?? 3000;
        /** @type {('myjd' | 'remoteapi')} */
        this._connectionType = "myjd";
        /** @type {Promise<void>} Serializes requests so the shared rid cannot race. */
        this._requestQueue = new RequestQueue();
    }

    /**
     * Retrieves the current session token.
     * @returns {string | null} The active session token.
     */
    getSessionToken() {
        return this._sessionToken;
    }

    /**
     * Checks if a connection (cloud or direct) is currently established.
     * @returns {boolean} True if connected, false otherwise.
     */
    isConnected() {
        return this._connected;
    }

    /**
     * Sets a custom application key for API requests.
     * @param {string} appKey - The new application key.
     * @returns {void}
     */
    setAppKey(appKey) {
        this._appKey = appKey;
    }

    /**
     * Logs through the optional injected logger; logger failures are ignored.
     * @private
     * @param {string} level - Logger method name (debug/warn/error).
     * @param {...any} args - Log arguments.
     * @returns {void}
     */
    _log(level, ...args) {
        try {
            this._logger?.[level]?.(...args);
        } catch (e) {
            // Logging must never break the client.
        }
    }

    /**
     * Resets the endpoint configuration to the cloud (myjd) defaults.
     * @private
     * @returns {void}
     */
    _resetCloudEndpoint() {
        this._connectionType = "myjd";
        this._apiUrl = this._baseUrl;
        this._contentType = "application/aesjson-jd; charset=utf-8";
    }

    /**
     * Clears all session-specific in-memory state.
     * @private
     * @returns {void}
     */
    _clearSessionState() {
        this._loginSecret = null;
        this._deviceSecret = null;
        this._sessionToken = null;
        this._regainToken = null;
        this._serverEncryptionToken = null;
        this._deviceEncryptionToken = null;
        this._devices = null;
        this._connected = false;
    }

    /**
     * Creates a cryptographic secret (key) used for authentication and token generation.
     * This uses SHA-256 hash of the concatenated lowercased email, password, and domain string.
     * @private
     * @param {string} email - The user's email.
     * @param {string} password - The user's password.
     * @param {string} domain - The domain ('server' for login secret, 'device' for device secret).
     * @returns {Promise<ArrayBuffer>} A promise that resolves to the 32-byte SHA-256 hash buffer.
     */
    async _secretCreate(email, password, domain) {
        if (!this._cryptoImpl?.subtle) {
            throw new MYJDConnectionException('crypto.subtle is unavailable; a secure context (HTTPS or localhost) is required');
        }
        const data = ENC.encode(email.toLowerCase() + password + domain.toLowerCase());
        return await sha256Digest(data, this._cryptoImpl);
    }

    /**
     * Computes server/device encryption tokens for a session token without mutating state.
     * @private
     * @param {string} sessionToken - Session token (hex).
     * @param {ArrayBuffer|null} previousServerToken - Previous server token, or null for the first token.
     * @returns {Promise<{serverEncryptionToken: ArrayBuffer, deviceEncryptionToken: ArrayBuffer}>}
     */
    async _computeEncryptionTokens(sessionToken, previousServerToken) {
        const sessionTokenBuffer = hexToBuffer(sessionToken);
        const oldToken = previousServerToken ?? this._loginSecret;
        const serverEncryptionToken = await sha256Digest(concatBuffers(oldToken, sessionTokenBuffer), this._cryptoImpl);
        const deviceEncryptionToken = await sha256Digest(concatBuffers(this._deviceSecret, sessionTokenBuffer), this._cryptoImpl);
        return { serverEncryptionToken, deviceEncryptionToken };
    }

    /**
     * Replaces the stored encryption tokens using the current session token.
     * @private
     * @returns {Promise<void>}
     */
    async _updateEncryptionTokens() {
        if (this._connectionType === "remoteapi") return;
        const tokens = await this._computeEncryptionTokens(this._sessionToken, this._serverEncryptionToken);
        this._serverEncryptionToken = tokens.serverEncryptionToken;
        this._deviceEncryptionToken = tokens.deviceEncryptionToken;
    }

    /**
     * Generates the HMAC-SHA256 signature required for GET requests to the MyJDownloader cloud API.
     * @private
     * @param {ArrayBuffer} keyBuffer - The encryption key (login or server encryption token).
     * @param {string} data - The raw URL query string (without the signature part).
     * @returns {Promise<string>} A promise that resolves to the hexadecimal representation of the signature.
     */
    async _signatureCreate(keyBuffer, data) {
        return await hmacSha256Hex(keyBuffer, data, this._cryptoImpl);
    }

    /**
     * Decrypts AES-CBC encrypted data received from the API using a specific secret token.
     * The first half of the secret token is used as the Initialization Vector (IV).
     * @private
     * @param {ArrayBuffer} secretTokenBuffer - The 32-byte token (server or device encryption token).
     * @param {string} dataBase64 - The Base64 encoded, encrypted payload.
     * @returns {Promise<string>} A promise that resolves to the decrypted JSON string.
     */
    async _decrypt(secretTokenBuffer, dataBase64) {
        if (this._connectionType === "remoteapi") {
            return dataBase64; 
        }

        return await aesDecrypt(secretTokenBuffer, dataBase64, this._cryptoImpl);
    }

    /**
     * Encrypts a JSON payload using AES-CBC encryption and a specific secret token.
     * @private
     * @param {ArrayBuffer} secretTokenBuffer - The 32-byte token (usually the device encryption token).
     * @param {string} dataStr - The raw JSON string to encrypt.
     * @returns {Promise<string>} A promise that resolves to the Base64 encoded, encrypted payload.
     */
    async _encrypt(secretTokenBuffer, dataStr) {
        if (this._connectionType === "remoteapi") {
            return dataStr;
        }

        return await aesEncrypt(secretTokenBuffer, dataStr, this._cryptoImpl);
    }

    /**
     * Updates the request ID (rid) to the current timestamp. This ID is used for tracking requests
     * and preventing replay attacks.
     * @returns {void}
     */
    updateRequestId() {
        this._requestId = Date.now();
    }

    /**
     * Establishes a connection to the MyJDownloader cloud API using email and password.
     * This performs key derivation and fetches the initial session and regain tokens.
     * @param {string} email - The MyJDownloader account email.
     * @param {string} password - The MyJDownloader account password.
     * @returns {Promise<Object>} A promise that resolves to the initial connection response, containing tokens.
     * @throws {MYJDConnectionException|MYJDApiException}
     */
    async connect(email, password) {
        this.updateRequestId();
        // Reset all internal state and tokens
        this._loginSecret = null;
        this._deviceSecret = null;
        this._sessionToken = null;
        this._regainToken = null;
        this._serverEncryptionToken = null;
        this._deviceEncryptionToken = null;
        this._devices = null;
        this._connected = false;
        this._disposed = false;
        this._resetCloudEndpoint();

        // Derive base secrets
        this._loginSecret = await this._secretCreate(email, password, "server");
        this._deviceSecret = await this._secretCreate(email, password, "device");

        const response = await this.requestApi(ENDPOINTS.core.connect.path, "GET", [
            ["email", email],
            ["appkey", this._appKey]
        ]);
        if (!response || typeof response !== 'object') {
            throw new MYJDConnectionException("No connection established\n");
        }

        // Compute tokens before mutating any session state: a malformed
        // session token must not leave a half-connected client behind.
        const tokens = await this._computeEncryptionTokens(response["sessiontoken"], null);
        this._sessionToken = response["sessiontoken"];
        this._regainToken = response["regaintoken"];
        this._serverEncryptionToken = tokens.serverEncryptionToken;
        this._deviceEncryptionToken = tokens.deviceEncryptionToken;
        this._connected = true;
        this.updateRequestId();
        await this.updateDevices();
        return response;
    }

    /**
     * Establishes a cloud (My.JDownloader) session, resetting endpoint state first.
     * @param {string} email - The MyJDownloader account email.
     * @param {string} password - The MyJDownloader account password.
     * @returns {Promise<Object>} The initial connection response.
     */
    async connectCloud(email, password) {
        return await this.connect(email, password);
    }

    /**
     * Establishes a direct connection, resetting endpoint state first.
     * @param {string} ip - The IP address of the JDownloader client.
     * @param {number} [port=3128] - The port of the JDownloader client's API.
     * @param {number} [timeout=3000] - The connection timeout in milliseconds.
     * @returns {Promise<Object>} The ping response.
     */
    async connectDirect(ip, port = 3128, timeout = 3000) {
        return await this.directConnect(ip, port, timeout);
    }

    /**
     * Establishes a direct connection to a JDownloader client via its IP and optional port.
     * This bypasses the MyJDownloader cloud entirely. WARNING: the deprecated
     * RemoteAPI used here is plaintext HTTP and unauthenticated — only use it
     * on a trusted local network, never expose it to untrusted networks.
     * @param {string} ip - The IP address of the JDownloader client.
     * @param {number} [port=3128] - The port of the JDownloader client's API.
     * @param {number} [timeout=3000] - The connection timeout in milliseconds.
     * @returns {Promise<Object>} A promise that resolves to the API response object (usually { message: 'pong' }).
     * @throws {TypeError} On invalid ip/port (before any network activity).
     * @throws {MYJDConnectionException|MYJDApiException}
     */
    async directConnect(ip, port = 3128, timeout = 3000) {
        const apiUrl = buildDirectApiUrl(ip, port);
        this.updateRequestId();
        // Reset tokens (not needed for direct connect)
        this._loginSecret = null;
        this._deviceSecret = null;
        this._sessionToken = null;
        this._regainToken = null;
        this._serverEncryptionToken = null;
        this._deviceEncryptionToken = null;

        // Configure for remoteapi type
        this._devices = [{
            'name': ip,
            'id': 'direct',
            'type': 'jd'
        }];
        this._connectionType = "remoteapi";
        this._apiUrl = apiUrl;
        this._contentType = "application/json; charset=utf-8"; // Direct connect does not use AES/JSON payload
        this._timeout = timeout;
        this._disposed = false;
        this._connected = true;
        
        // Attempt a ping to confirm connection
        let response;
        try {
            const respFull = await this.requestApi(ENDPOINTS.core.ping.path, "GET", []);
            if (!respFull || typeof respFull !== 'object') {
                throw new MYJDConnectionException("No connection established\n");
            }
            response = respFull['data'];
        } catch (e) {
            this._connected = false;
            throw e;
        }

        this._connected = !!response;
        this.updateRequestId();
        return response;
    }

    /**
     * Reconnects to the MyJDownloader cloud API using the regain token to refresh the session.
     * @returns {Promise<Object>} A promise that resolves to the new session details.
     * @throws {MYJDConnectionException|MYJDApiException}
     */
    async reconnect() {
        if (this._connectionType === "remoteapi") return true;

        const response = await this.requestApi(ENDPOINTS.core.reconnect.path, "GET", [
            ["sessiontoken", this._sessionToken],
            ["regaintoken", this._regainToken]
        ]);
        if (!response || typeof response !== 'object') {
            throw new MYJDConnectionException("No connection established\n");
        }

        const tokens = await this._computeEncryptionTokens(response["sessiontoken"], this._serverEncryptionToken);
        this.updateRequestId();
        this._sessionToken = response["sessiontoken"];
        this._regainToken = response["regaintoken"];
        this._serverEncryptionToken = tokens.serverEncryptionToken;
        this._deviceEncryptionToken = tokens.deviceEncryptionToken;
        return response;
    }

    /**
     * Exports the current cloud session as a plain JSON-serializable object so an
     * application can resume it later (e.g. after a page reload) without the password.
     * The library writes nothing to storage; persisting the returned object and
     * protecting it is the application's responsibility. Treat the exported object
     * like a refresh-token credential: it contains server-issued tokens, a derived
     * signing key, and the password-derived device secret needed to rotate device
     * tokens on reconnect. It never contains the password, email or login secret.
     * @returns {{version: number, sessionToken: string, regainToken: string, serverEncryptionToken: string, deviceSecret: string}} Session export object.
     * @throws {MYJDConnectionException} If no established cloud session exists.
     */
    exportSession() {
        if (this._connectionType !== "myjd" || !this._connected || !this._sessionToken || !this._regainToken || !this._serverEncryptionToken || !this._deviceSecret) {
            throw new MYJDConnectionException("No established cloud session to export\n");
        }
        return {
            version: 1,
            sessionToken: this._sessionToken,
            regainToken: this._regainToken,
            serverEncryptionToken: bufferToHex(this._serverEncryptionToken),
            deviceSecret: bufferToHex(this._deviceSecret)
        };
    }

    /**
     * Restores a session previously produced by exportSession() without the password,
     * by validating it through reconnect() (which rotates all session tokens).
     * On any failure the client is left disconnected with all session state cleared.
     * @param {Object} data - Exported session object.
     * @returns {Promise<Object>} Reconnect response with the rotated session tokens.
     * @throws {TypeError} On malformed data or unsupported version (before any network activity).
     * @throws {MYJDDecodeException} On malformed hex fields or undecryptable responses.
     * @throws {MYJDSessionException|MYJDTokenInvalidException} If the session expired or was disconnected.
     * @throws {MYJDConnectionException} On network failure.
     */
    async restoreSession(data) {
        this._clearSessionState();
        this._resetCloudEndpoint();

        if (!data || typeof data !== 'object' || Array.isArray(data)) {
            throw new TypeError('Invalid session data: expected an object');
        }
        if (data.version !== 1) {
            throw new TypeError(`Unsupported session version: ${data.version}`);
        }
        for (const field of ['sessionToken', 'regainToken', 'serverEncryptionToken', 'deviceSecret']) {
            if (typeof data[field] !== 'string' || data[field] === '') {
                throw new TypeError(`Invalid session data: missing ${field}`);
            }
        }
        const serverEncryptionToken = hexToBuffer(data.serverEncryptionToken);
        const deviceSecret = hexToBuffer(data.deviceSecret);
        hexToBuffer(data.sessionToken);
        if (serverEncryptionToken.byteLength !== 32 || deviceSecret.byteLength !== 32) {
            throw new MYJDDecodeException('Invalid session data: encryption tokens must be 32 bytes');
        }

        this._disposed = false;
        this._sessionToken = data.sessionToken;
        this._regainToken = data.regainToken;
        this._serverEncryptionToken = serverEncryptionToken;
        this._deviceSecret = deviceSecret;
        this._connected = true;

        let response;
        try {
            response = await this.reconnect();
        } catch (e) {
            this._clearSessionState();
            this._resetCloudEndpoint();
            throw e;
        }
        this._connected = true;
        await this.updateDevices();
        return response;
    }

    /**
     * Disconnects from the MyJDownloader API, invalidating the current session.
     * @returns {Promise<Object | boolean>} A promise that resolves to the API response object or true if using direct connection.
     */
    async disconnect() {
        let response;
        if (this._connectionType === "remoteapi") {
            response = true;
        } else {
            response = await this.requestApi(ENDPOINTS.core.disconnect.path, "GET", [
                ["sessiontoken", this._sessionToken]
            ]);
        }
        
        // Clear all session-specific state
        this.updateRequestId();
        this._loginSecret = null;
        this._deviceSecret = null;
        this._sessionToken = null;
        this._regainToken = null;
        this._serverEncryptionToken = null;
        this._deviceEncryptionToken = null;
        this._devices = null;
        this._connected = false;
        return response;
    }

    /**
     * Disposes the client: disconnects, disposes all created device handles,
     * and blocks further requests. Idempotent; connect() re-enables the client.
     * @returns {Promise<void>}
     */
    async dispose() {
        if (this._disposed) return;
        try {
            await this.disconnect();
        } catch (e) {
            this._log('warn', 'disconnect during dispose failed', e);
        }
        this._disposed = true;
        for (const device of [...this._deviceInstances]) {
            device.dispose();
        }
        this._deviceInstances.clear();
        this._deviceCache.clear();
    }

    /**
     * Fetches the current list of JDownloader devices connected to the account.
     * @returns {Promise<void>}
     * @throws {MYJDConnectionException|MYJDApiException}
     */
    async updateDevices() {
        if (this._connectionType === "remoteapi") return;
        const response = await this.requestApi(ENDPOINTS.core.listdevices.path, "GET", [
            ["sessiontoken", this._sessionToken]
        ]);
        if (!response || typeof response !== 'object') {
            throw new MYJDConnectionException("No connection established\n");
        }
        this.updateRequestId();
        this._devices = response["list"];
    }

    /**
     * Returns the cached list of connected JDownloader devices.
     * @returns {Object[] | null} An array of device objects (name, id, type) or null if not fetched.
     */
    listDevices() {
        return this._devices;
    }

    /**
     * Creates and tracks a JDDevice handle so dispose() can clean it up.
     * @private
     * @param {Object} deviceDict - Raw device info.
     * @returns {JDDevice} The tracked device handle.
     */
    _makeDevice(deviceDict) {
        const deviceId = deviceDict?.["id"];
        if (deviceId !== undefined && deviceId !== null) {
            const cached = this._deviceCache.get(deviceId);
            if (cached && !cached._deviceDisposed) {
                return cached;
            }
            this._deviceCache.delete(deviceId);
        }
        const device = new JDDevice(this, deviceDict);
        this._deviceInstances.add(device);
        if (deviceId !== undefined && deviceId !== null) {
            this._deviceCache.set(deviceId, device);
        }
        return device;
    }

    /**
     * Forgets a disposed device handle so it can be garbage collected and recreated.
     * @private
     * @param {JDDevice} device - The disposed handle.
     * @returns {void}
     */
    _forgetDevice(device) {
        this._deviceInstances.delete(device);
        if (device.deviceId !== undefined && device.deviceId !== null) {
            this._deviceCache.delete(device.deviceId);
        }
    }

    /**
     * Retrieves a JDDevice instance, either by name, ID, or the first available device.
     * @param {string} [deviceName=null] - The name of the device to retrieve.
     * @param {string} [deviceId=null] - The ID of the device to retrieve.
     * @returns {JDDevice} An instance of the JDDevice class for the specified device.
     * @throws {MYJDConnectionException} If not connected.
     * @throws {MYJDDeviceNotFoundException} If the specified device is not found.
     */
    getDevice(deviceName = null, deviceId = null) {
        if (!this.isConnected()) {
            throw new MYJDConnectionException("No connection established\n");
        }
        if (deviceId !== null) {
            for (const device of this._devices) {
                if (device["id"] === deviceId) return this._makeDevice(device);
            }
        } else if (deviceName !== null) {
            for (const device of this._devices) {
                if (device["name"] === deviceName) return this._makeDevice(device);
            }
        } else if (this._devices.length > 0) {
            // Return the first device if no identifier is provided
            return this._makeDevice(this._devices[0]);
        }
        throw new MYJDDeviceNotFoundException("Device not found\n");
    }

    /**
     * Executes a raw API request, handling the cryptographic signing, encryption, and decryption required by MyJDownloader.
     * @param {string} path - The API endpoint path (e.g., '/my/connect', '/downloadsV2/queryLinks').
     * @param {string} [httpMethod='GET'] - 'GET' for core MyJD calls, 'POST' for device-specific actions.
     * @param {any[] | null} [params=null] - URL parameters for GET, or request parameters for POST.
     * @param {string | null} [action=null] - The action URL fragment for device-specific POST calls (e.g., '/t_<token>_<id>').
     * @param {string | null} [api=null] - Overrides the base API URL (used for direct connections).
     * @returns {Promise<Object | null>} A promise that resolves to the decrypted and parsed JSON response object.
     * @throws {MYJDConnectionException} On network failure or if not connected.
     * @throws {MYJDDecodeException} If the response cannot be decrypted or parsed.
     * @throws {MYJDApiException} For API-specific errors (e.g., Auth Failed, Bad Parameters).
     */
    async requestApi(path, httpMethod = "GET", params = null, action = null, api = null, requestOptions = {}) {
        try {
            return await this._requestQueue.run(() => this._requestApiInternal(path, httpMethod, params, action, api, requestOptions));
        } catch (e) {
            // The session-expired hook runs outside the queue: it may itself
            // issue requests (e.g. reconnect) without deadlocking.
            if (this._onSessionExpired && (e instanceof MYJDSessionException || e instanceof MYJDTokenInvalidException)) {
                try {
                    await this._onSessionExpired(e);
                } catch (hookError) {
                    this._log('warn', 'onSessionExpired hook failed', hookError);
                }
            }
            throw e;
        }
    }

    async _requestApiInternal(path, httpMethod = "GET", params = null, action = null, api = null, requestOptions = {}) {
        if (!api) api = this._apiUrl;
        let data = null;

        if (this._disposed) {
            throw new MYJDConnectionException("Client disposed\n");
        }
        if (!this.isConnected() && path !== ENDPOINTS.core.connect.path) {
            throw new MYJDConnectionException("No connection established\n");
        }

        let encryptedResponse;
        let finalUrl;

        if (httpMethod === "GET") {
            let query = path + "?";
            if (params !== null) {
                for (const param of params) {
                    // Special handling for encryptedLoginSecret which is already URL encoded
                    if (param[0] !== "encryptedLoginSecret") {
                        query += `${param[0]}=${encodeURIComponent(param[1])}&`;
                    } else {
                        query += `&${param[0]}=${param[1]}&`;
                    }
                }
            }
            query += "rid=" + this._requestId;

            // Cloud API calls require cryptographic signature
            if (this._connectionType === "myjd") {
                let qList = [path + "?"];
                if (params) {
                    for(const p of params) {
                        if (p[0] !== "encryptedLoginSecret") qList.push(`${p[0]}=${encodeURIComponent(p[1])}`);
                        else qList.push(`&${p[0]}=${p[1]}`);
                    }
                }
                qList.push("rid=" + this._requestId);

                let sigData = qList[0] + qList.slice(1).join('&');
                let signature;

                // Sign using loginSecret initially, then serverEncryptionToken
                if (this._serverEncryptionToken === null) {
                    signature = await this._signatureCreate(this._loginSecret, sigData);
                } else {
                    signature = await this._signatureCreate(this._serverEncryptionToken, sigData);
                }
                
                query = sigData + "&signature=" + signature;
            } else {
                 // Direct API calls (remoteapi) do not require signatures on GETs
                 let qList = [path + "?"];
                 if (params) {
                    for(const p of params) {
                         if (p[0] !== "encryptedLoginSecret") qList.push(`${p[0]}=${encodeURIComponent(p[1])}`);
                         else qList.push(`&${p[0]}=${p[1]}`);
                    }
                 }
                 qList.push("rid=" + this._requestId);
                 query = qList[0] + qList.slice(1).join('&');
            }

            finalUrl = api + query;
            
            try {
                encryptedResponse = await fetchWithTimeout(this._fetchImpl, finalUrl, { method: 'GET' }, requestOptions.timeoutMs ?? this._timeout, requestOptions.signal);
            } catch (e) {
                this._log('warn', 'GET request failed', path, e);
                throw new MYJDConnectionException("No connection established\n");
            }

        } else {
            // POST - Used for device actions (encrypted payload)
            data = buildRequestBody({
                apiVersion: this._apiVersion,
                path: path,
                params: params,
                rid: this._requestId,
                connectionType: this._connectionType
            });

            // Encrypt the payload using the device encryption token
            const encryptedData = await this._encrypt(this._deviceEncryptionToken, data);

            let requestUrl;
            if (action !== null) {
                // Cloud path for device action: <api url><action><path>
                requestUrl = api + action + path;
            } else {
                // Fallback (shouldn't happen for POST but kept for structure)
                requestUrl = api + path;
            }

            try {
                encryptedResponse = await fetchWithTimeout(this._fetchImpl, requestUrl, {
                    method: 'POST',
                    headers: { "Content-Type": this._contentType },
                    body: encryptedData
                }, requestOptions.timeoutMs ?? this._timeout, requestOptions.signal);
            } catch (e) {
                this._log('warn', 'POST request failed', path, e);
                return null;
            }
        }

        // --- Response Handling ---
        if (encryptedResponse.status !== 200) {
            // Error response - attempt to parse it (may be encrypted or plain JSON error)
            let errorMsg;
            try {
                errorMsg = JSON.parse(encryptedResponse.text);
            } catch (e) {
                try {
                     // Try decrypting with device token if plain JSON fails (for device errors)
                     const decrypted = await this._decrypt(this._deviceEncryptionToken, encryptedResponse.text);
                     errorMsg = JSON.parse(decrypted);
                } catch (e2) {
                    // If all decoding attempts fail, throw decode exception
                    throw new MYJDDecodeException(`Failed to decode response: ${encryptedResponse.text}`);
                }
            }
            
            // Construct detailed error message and throw specific exception
            let msg = `\n\tSOURCE: ${errorMsg["src"]}\n\tTYPE: ${errorMsg["type"]}\n------\nREQUEST_URL: ${api}${path}\n`;
            
            const apiException = MYJDApiException.getException(errorMsg["src"], errorMsg["type"], msg);
            throw apiException;
        }

        // Decrypt the successful response
        let response;
        try {
            if (action === null) {
                // General cloud response (GET)
                if (!this._serverEncryptionToken) {
                    response = await this._decrypt(this._loginSecret, encryptedResponse.text);
                } else {
                    response = await this._decrypt(this._serverEncryptionToken, encryptedResponse.text);
                }
            } else {
                // Device action response (POST)
                response = await this._decrypt(this._deviceEncryptionToken, encryptedResponse.text);
            }
        } catch (e) {
            throw new MYJDDecodeException(`Failed to decrypt response: ${e.message}`);
        }

        // Parse JSON response
        let jsondata;
        try {
            jsondata = JSON.parse(response);
        } catch(e) {
             // Handle case where response might not be a JSON object (e.g. ping)
             jsondata = response; 
        }

        // Request ID validation
        if (jsondata && typeof jsondata === 'object' && 'rid' in jsondata) {
            if (jsondata['rid'] !== this._requestId) {
                this.updateRequestId();
                return null;
            }
        }
        this.updateRequestId();
        return jsondata;
    }

    /**
     * Gets the current connection type being used ('myjd' for cloud, 'remoteapi' for direct).
     * @returns {('myjd' | 'remoteapi')} The connection type.
     */
    getConnectionType() {
        return this._connectionType;
    }

    /**
     * Internal utility method to prepare parameters for transmission in a POST request.
     * This handles converting complex objects (dicts/arrays) to JSON strings as required by the API.
     * @private
     * @param {any[] | null} params - The raw list of parameters.
     * @returns {any[] | null} The adapted list of parameters ready for the API request object.
     */
    _adaptParamsForRequest(params) {
        return adaptParamsForRequest(params, this._connectionType);
    }
}
