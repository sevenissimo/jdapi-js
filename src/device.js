import {
    MYJDConnectionException
} from './exception.js';
import { Accounts } from './namespaces/accounts.js';
import { Captcha } from './namespaces/captcha.js';
import { Config } from './namespaces/config.js';
import { Dialog } from './namespaces/dialog.js';
import { DownloadController } from './namespaces/downloadController.js';
import { Downloads } from './namespaces/downloads.js';
import { Extension } from './namespaces/extension.js';
import { Linkgrabber } from './namespaces/linkgrabber.js';
import { Reconnect } from './namespaces/reconnect.js';
import { System } from './namespaces/system.js';
import { Toolbar } from './namespaces/toolbar.js';
import { JD } from './namespaces/jd.js';
import { ENDPOINTS } from './namespaces/endpoints.js';
import { buildDirectApiUrl } from './protocol.js';
import { Update } from './namespaces/update.js';

/**
 * @class
 * @description Represents a single JDownloader client instance (a device) accessible through MyJDownloader.
 * It encapsulates all device-specific API controllers (Accounts, Linkgrabber, etc.) and handles direct vs. remote connection logic.
 */
export class JDDevice {
    /**
     * @constructor
     * @param {JDApiClient} jd - The main JDApiClient instance.
     * @param {Object} deviceDict - The raw device information object from the JDApiClient `listdevices` response.
     */
    constructor(jd, deviceDict) {
        /** @type {string} */
        this.name = deviceDict["name"];
        /** @type {string} */
        this.deviceId = deviceDict["id"];
        /** @type {string} */
        this.deviceType = deviceDict["type"];
        /** @type {JDApiClient} */
        this.myJD = jd;

        // Initialize controllers
        /** @type {Accounts} */
        this.accounts = new Accounts(this);
        /** @type {Config} */
        this.config = new Config(this);
        /** @type {Linkgrabber} */
        this.linkgrabber = new Linkgrabber(this);
        /** @type {Captcha} */
        this.captcha = new Captcha(this);
        /** @type {Downloads} */
        this.downloads = new Downloads(this);
        /** @type {Toolbar} */
        this.toolbar = new Toolbar(this);
        /** @type {DownloadController} */
        this.downloadcontroller = new DownloadController(this);
        /** @type {Extension} */
        this.extensions = new Extension(this);
        /** @type {JD} */
        this.jd = new JD(this);
        /** @type {Dialog} */
        this.dialogs = new Dialog(this);
        /** @type {Reconnect} */
        this.reconnect = new Reconnect(this);
        /** @type {Update} */
        this.update = new Update(this);
        /** @type {System} */
        this.system = new System(this);
        /** @type {Object[] | null} */
        this._directConnectionInfo = null;
        /** @type {boolean} */
        this._directConnectionEnabled = true;
        /** @type {number} */
        this._directConnectionCooldown = 0;
        /** @type {number} */
        this._directConnectionConsecutiveFailures = 0;
        
        /** @type {AbortController} Aborts the background direct-connection refresh on dispose. */
        this._disposeController = new AbortController();
        /** @type {boolean} */
        this._deviceDisposed = false;
        // Init async background refresh (best-effort: never reject unhandled)
        this._directConnectionReady = this._refreshDirectConnections().catch(() => {});
    }

    /**
     * Retrieves the current direct connection details (IP, port) from the MyJDownloader server.
     * This is crucial for attempting local/direct communication instead of routing everything through the MyJDownloader cloud.
     * @private
     * @returns {Promise<void>}
     */
    async _refreshDirectConnections() {
        if (this.myJD.getConnectionType() === "remoteapi") {
            return;
        }
        try {
            const response = await this.myJD.requestApi(ENDPOINTS.core.getDirectConnectionInfos.path,
                "POST", null, this._actionUrl(), null, { signal: this._disposeController.signal });

            if (response && response['data'] && response['data']['infos'] && response['data']['infos'].length !== 0) {
                this._updateDirectConnections(response['data']['infos']);
            }
        } catch (e) {
            // Direct connection is best-effort; cloud fallback remains available.
            this.myJD._log?.('warn', 'direct connection refresh failed', e);
        }
    }

    /**
     * Updates the internal list of direct connection information, managing cooldown status.
     * @private
     * @param {Object[]} directInfo - New list of direct connection objects.
     * @returns {void}
     */
    _updateDirectConnections(directInfo) {
        let tmp = [];
        if (this._directConnectionInfo === null) {
            for (const conn of directInfo) {
                tmp.push({'conn': conn, 'cooldown': 0});
            }
            this._directConnectionInfo = tmp;
            return;
        }

        this._directConnectionInfo = this._directConnectionInfo.filter(i => {
             const exists = directInfo.some(d => JSON.stringify(d) === JSON.stringify(i['conn']));
             if(exists) {
                 directInfo = directInfo.filter(d => JSON.stringify(d) !== JSON.stringify(i['conn']));
                 return true;
             }
             return false;
        });

        for (const conn of directInfo) {
            this._directConnectionInfo.push({'conn': conn, 'cooldown': 0});
        }
    }

    /**
     * Enables attempts to connect directly to the JDownloader client, bypassing the cloud API when possible.
     * @returns {Promise<void>}
     */
    async enableDirectConnection() {
        this._directConnectionEnabled = true;
        await this._refreshDirectConnections();
    }

    /**
     * Disables the direct connection attempts, forcing all communication through the MyJDownloader cloud API.
     * @returns {void}
     */
    disableDirectConnection() {
        this._directConnectionEnabled = false;
        this._directConnectionInfo = null;
    }

    /**
     * Disposes this device handle: aborts any in-flight background refresh
     * and blocks further actions. Idempotent.
     * @returns {void}
     */
    dispose() {
        if (this._deviceDisposed) return;
        this._deviceDisposed = true;
        this._disposeController.abort();
        this.disableDirectConnection();
        try {
            this.myJD?._forgetDevice?.(this);
        } catch (e) {
            // Deregistration is best-effort (foreign/fake client objects may not provide it).
        }
    }

    /**
     * Performs an action (API command) on the JDownloader device. This method handles encryption,
     * action URL generation, and attempts direct connection if enabled before falling back to the cloud.
     * @param {string} path - The specific API endpoint path (e.g., '/linkgrabberv2/queryLinks').
     * @param {any[]} [params] - Array of parameters for the API command.
     * @param {string} [httpAction='POST'] - The HTTP method to use (usually 'POST' for device actions).
     * @returns {Promise<Object>} A promise that resolves to the 'data' part of the decrypted API response.
     * @throws {MYJDConnectionException|MYJDApiException}
     */
    async action(path, params = [], httpAction = "POST") {
        if (this._deviceDisposed) {
            throw new MYJDConnectionException("Device disposed\n");
        }
        await this._directConnectionReady;
        let actionUrl = null;
        if (this.myJD.getConnectionType() !== "remoteapi") {
            actionUrl = this._actionUrl();
        }

        const now = Date.now() / 1000;

        // 1. Check for direct connection feasibility
        if (!this._directConnectionEnabled || this._directConnectionInfo === null || now < this._directConnectionCooldown) {
            // Fallback to cloud API
            const response = await this.myJD.requestApi(path, httpAction, params, actionUrl);
            if (response === null) {
                throw new MYJDConnectionException("No connection established\n");
            } else {
                if (this._directConnectionEnabled && Date.now() / 1000 >= this._directConnectionCooldown) {
                    await this._refreshDirectConnections();
                }
                return response['data'];
            }
        } else {
            // 2. Attempt direct connection
            for (let i = 0; i < this._directConnectionInfo.length; i++) {
                const conn = this._directConnectionInfo[i];
                if (Date.now() / 1000 > conn['cooldown']) {
                    const connection = conn['conn'];
                    let api;
                    try {
                        api = buildDirectApiUrl(connection["ip"], connection["port"]);
                    } catch (e) {
                        conn['cooldown'] = (Date.now() / 1000) + 60;
                        continue;
                    }
                    let response = null;
                    try {
                        response = await this.myJD.requestApi(path, httpAction, params, actionUrl, api);
                    } catch (e) {
                        if (!(e instanceof MYJDConnectionException)) throw e;
                    }
                    
                    if (response !== null) {
                        // Success: move to front of list and reset error state
                        this._directConnectionInfo.splice(i, 1);
                        this._directConnectionInfo.unshift(conn);
                        this._directConnectionConsecutiveFailures = 0;
                        return response['data'];
                    } else {
                        // Failure: apply cooldown for 60 seconds
                        conn['cooldown'] = (Date.now() / 1000) + 60;
                    }
                }
            }

            // 3. Direct connection failed for all addresses, fall back to cloud API and apply cooldown
            this._directConnectionConsecutiveFailures += 1;
            // Increase cooldown duration exponentially based on consecutive failures
            this._directConnectionCooldown = (Date.now() / 1000) + (60 * this._directConnectionConsecutiveFailures);

            const response = await this.myJD.requestApi(path, httpAction, params, actionUrl);
            if (response === null) {
                throw new MYJDConnectionException("No connection established\n");
            }
            await this._refreshDirectConnections(); // Refresh direct info after cloud success
            return response['data'];
        }
    }

    /**
     * Creates the unique action URL path required for sending encrypted commands to the device
     * via the MyJDownloader cloud endpoint.
     * @private
     * @returns {string} The formatted action URL part: '/t_<sessionToken>_<deviceId>'.
     */
    _actionUrl() {
        return "/t_" + this.myJD.getSessionToken() + "_" + this.deviceId;
    }
}
