import {
    MYJDApiException,
    MYJDConnectionException,
    MYJDDecodeException,
    MYJDDeviceNotFoundException
} from './exception.js';
import { JDDevice } from './device.js';
import {
    ENC,
    concatBuffers,
    hexToBuffer,
    sha256Digest,
    hmacSha256Hex,
    aesEncrypt,
    aesDecrypt
} from './crypto.js';
import { RequestQueue, fetchWithTimeout } from './transport.js';
import { adaptParamsForRequest, buildRequestBody } from './protocol.js';

/**
 * @class
 * @description The main client class for interacting with the MyJDownloader API.
 * It manages authentication, encryption keys, sessions, and device discovery.
 */
export class MyJDApi {
    /**
     * @constructor
     */
    constructor() {
        /** @type {number} */
        this._requestId = Date.now();
        /** @type {string} */
        this._apiUrl = "https://api.jdownloader.org";
        /** @type {string} */
        this._appKey = "http://git.io/vmcsk";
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
        this._timeout = 3000;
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
     * Creates a cryptographic secret (key) used for authentication and token generation.
     * This uses SHA-256 hash of the concatenated lowercased email, password, and domain string.
     * @private
     * @param {string} email - The user's email.
     * @param {string} password - The user's password.
     * @param {string} domain - The domain ('server' for login secret, 'device' for device secret).
     * @returns {Promise<ArrayBuffer>} A promise that resolves to the 32-byte SHA-256 hash buffer.
     */
    async _secretCreate(email, password, domain) {
        if (typeof crypto === 'undefined' || !crypto.subtle) {
            throw new MYJDConnectionException('crypto.subtle is unavailable; a secure context (HTTPS or localhost) is required');
        }
        const data = ENC.encode(email.toLowerCase() + password + domain.toLowerCase());
        return await sha256Digest(data, globalThis.crypto);
    }

    /**
     * Generates the new server and device encryption tokens after a successful connect or reconnect.
     * These are based on the session token and the respective base secrets (`_loginSecret` or `_deviceSecret`).
     * @private
     * @returns {Promise<void>}
     */
    async _updateEncryptionTokens() {
        if (this._connectionType === "remoteapi") return;

        let oldToken;
        // Server encryption token update
        if (this._serverEncryptionToken === null) {
            oldToken = this._loginSecret; // Use login secret for the first token
        } else {
            oldToken = this._serverEncryptionToken; // Use the previous token for subsequent updates (reconnect)
        }

        const sessionTokenBuffer = hexToBuffer(this._sessionToken);
        
        // serverEncryptionToken = SHA-256(oldToken + sessionToken)
        let input = concatBuffers(oldToken, sessionTokenBuffer);
        this._serverEncryptionToken = await sha256Digest(input, globalThis.crypto);

        // deviceEncryptionToken = SHA-256(deviceSecret + sessionToken)
        input = concatBuffers(this._deviceSecret, sessionTokenBuffer);
        this._deviceEncryptionToken = await sha256Digest(input, globalThis.crypto);
    }

    /**
     * Generates the HMAC-SHA256 signature required for GET requests to the MyJDownloader cloud API.
     * @private
     * @param {ArrayBuffer} keyBuffer - The encryption key (login or server encryption token).
     * @param {string} data - The raw URL query string (without the signature part).
     * @returns {Promise<string>} A promise that resolves to the hexadecimal representation of the signature.
     */
    async _signatureCreate(keyBuffer, data) {
        return await hmacSha256Hex(keyBuffer, data, globalThis.crypto);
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

        return await aesDecrypt(secretTokenBuffer, dataBase64, globalThis.crypto);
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

        return await aesEncrypt(secretTokenBuffer, dataStr, globalThis.crypto);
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
        this._connectionType = "myjd";
        this._apiUrl = "https://api.jdownloader.org";
        this._contentType = "application/aesjson-jd; charset=utf-8";

        // Derive base secrets
        this._loginSecret = await this._secretCreate(email, password, "server");
        this._deviceSecret = await this._secretCreate(email, password, "device");

        const response = await this.requestApi("/my/connect", "GET", [
            ["email", email],
            ["appkey", this._appKey]
        ]);

        this._connected = true;
        this.updateRequestId();
        this._sessionToken = response["sessiontoken"];
        this._regainToken = response["regaintoken"];
        await this._updateEncryptionTokens();
        await this.updateDevices();
        return response;
    }

    /**
     * Establishes a direct connection to a JDownloader client via its IP and optional port.
     * This bypasses the MyJDownloader cloud entirely.
     * @param {string} ip - The IP address of the JDownloader client.
     * @param {number} [port=3128] - The port of the JDownloader client's API.
     * @param {number} [timeout=3000] - The connection timeout in milliseconds.
     * @returns {Promise<Object>} A promise that resolves to the API response object (usually { message: 'pong' }).
     * @throws {MYJDConnectionException|MYJDApiException}
     */
    async directConnect(ip, port = 3128, timeout = 3000) {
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
        this._apiUrl = "http://" + ip + ":" + port;
        this._contentType = "application/json; charset=utf-8"; // Direct connect does not use AES/JSON payload
        this._timeout = timeout;
        this._connected = true; 
        
        // Attempt a ping to confirm connection
        const respFull = await this.requestApi("/device/ping", "GET", []);
        const response = respFull['data'];
        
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

        const response = await this.requestApi("/my/reconnect", "GET", [
            ["sessiontoken", this._sessionToken],
            ["regaintoken", this._regainToken]
        ]);
        
        this.updateRequestId();
        this._sessionToken = response["sessiontoken"];
        this._regainToken = response["regaintoken"];
        await this._updateEncryptionTokens();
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
            response = await this.requestApi("/my/disconnect", "GET", [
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
     * Fetches the current list of JDownloader devices connected to the account.
     * @returns {Promise<void>}
     * @throws {MYJDConnectionException|MYJDApiException}
     */
    async updateDevices() {
        if (this._connectionType === "remoteapi") return;
        const response = await this.requestApi("/my/listdevices", "GET", [
            ["sessiontoken", this._sessionToken]
        ]);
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
                if (device["id"] === deviceId) return new JDDevice(this, device);
            }
        } else if (deviceName !== null) {
            for (const device of this._devices) {
                if (device["name"] === deviceName) return new JDDevice(this, device);
            }
        } else if (this._devices.length > 0) {
            // Return the first device if no identifier is provided
            return new JDDevice(this, this._devices[0]);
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
    async requestApi(path, httpMethod = "GET", params = null, action = null, api = null) {
        return this._requestQueue.run(() => this._requestApiInternal(path, httpMethod, params, action, api));
    }

    async _requestApiInternal(path, httpMethod = "GET", params = null, action = null, api = null) {
        if (!api) api = this._apiUrl;
        let data = null;

        if (!this.isConnected() && path !== "/my/connect") {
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
                encryptedResponse = await fetchWithTimeout((url, opts) => fetch(url, opts), finalUrl, { method: 'GET' }, this._timeout);
            } catch (e) {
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
                encryptedResponse = await fetchWithTimeout((url, opts) => fetch(url, opts), requestUrl, {
                    method: 'POST',
                    headers: { "Content-Type": this._contentType },
                    body: encryptedData
                }, this._timeout);
            } catch (e) {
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
            
            throw MYJDApiException.getException(errorMsg["src"], errorMsg["type"], msg);
        }

        // Decrypt the successful response
        let response;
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
