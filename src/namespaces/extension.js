import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides methods to manage JDownloader extensions and add-ons.
 */
export class Extension {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = "/extensions";
    }

    /**
     * Lists all installed and available extensions, optionally filtering the returned data.
     * @param {Object[]} [params] - An array of query objects defining data fields to retrieve.
     * @returns {Promise<Object[]>} A promise that resolves to an array of extension information objects.
     */
    async list(params = [{
        "configInterface": true,
        "description": true,
        "enabled": true,
        "iconKey": true,
        "name": true,
        "pattern": "",
        "installed": true
    }]) {
        return await this.device.action(ENDPOINTS.extension.list.path, params);
    }

    /**
     * Installs an extension by its ID (if available).
     * @param {string} id - The unique ID of the extension to install.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async install(id) {
        return await this.device.action(ENDPOINTS.extension.install.path, [id]);
    }

    /**
     * Checks if a specific extension is installed.
     * @param {string} id - The unique ID of the extension.
     * @returns {Promise<boolean>} A promise that resolves to true if the extension is installed.
     */
    async isInstalled(id) {
        return await this.device.action(ENDPOINTS.extension.isInstalled.path, [id]);
    }

    /**
     * Checks if a specific extension is currently enabled.
     * @param {string} id - The unique ID of the extension.
     * @returns {Promise<boolean>} A promise that resolves to true if the extension is enabled.
     */
    async isEnabled(id) {
        return await this.device.action(ENDPOINTS.extension.isEnabled.path, [id]);
    }

    /**
     * Enables or disables a specific extension.
     * @param {string} id - The unique ID of the extension.
     * @param {boolean} enabled - True to enable, false to disable.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async setEnabled(id, enabled) {
        return await this.device.action(ENDPOINTS.extension.setEnabled.path, [id, enabled]);
    }
}
