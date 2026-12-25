import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides access to the JDownloader GUI toolbar status and controls.
 */
export class Toolbar {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = "/toolbar";
        /** @type {Object | null} */
        this.status = null;
    }

    /**
     * Retrieves the current status of the toolbar elements, including speed limit state.
     * @param {Object} [params=null] - Optional query parameters.
     * @returns {Promise<Object>} A promise that resolves to the toolbar status object.
     */
    async getStatus(params = null) {
        return await this.device.action(ENDPOINTS.toolbar.getStatus.path);
    }

    /**
     * Internal method to determine if the download speed limit is currently active.
     * @returns {Promise<number>} A promise that resolves to 1 if the limit is enabled, 0 otherwise.
     */
    async statusDownloadSpeedLimit() {
        this.status = await this.getStatus();
        return this.status['limit'] ? 1 : 0;
    }

    /**
     * Enables the configured download speed limit.
     * @returns {Promise<void>}
     */
    async enableDownloadSpeedLimit() {
        this.limitEnabled = await this.statusDownloadSpeedLimit();
        if (!this.limitEnabled) {
            await this.device.action(ENDPOINTS.toolbar.toggleDownloadSpeedLimit.path);
        }
    }

    /**
     * Disables the configured download speed limit.
     * @returns {Promise<void>}
     */
    async disableDownloadSpeedLimit() {
        this.limitEnabled = await this.statusDownloadSpeedLimit();
        if (this.limitEnabled) {
            await this.device.action(ENDPOINTS.toolbar.toggleDownloadSpeedLimit.path);
        }
    }
}
