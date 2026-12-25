import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides methods for controlling the reconnection process (used to get a new IP address).
 */
export class Reconnect {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = "/reconnect";
    }

    /**
     * Forces JDownloader to execute the configured reconnection method.
     * @returns {Promise<boolean>} A promise that resolves to true if the reconnection was initiated.
     */
    async doReconnect() {
        return await this.device.action(ENDPOINTS.reconnect.doReconnect.path);
    }
}
