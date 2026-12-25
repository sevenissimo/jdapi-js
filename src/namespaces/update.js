import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides methods to manage JDownloader updates.
 */
export class Update {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = '/update';
    }

    /**
     * Restarts JDownloader and immediately starts the update process.
     * @returns {Promise<boolean>} A promise that resolves to true if the update was initiated.
     */
    async restartAndUpdate() {
        return await this.device.action(ENDPOINTS.update.restartAndUpdate.path);
    }

    /**
     * Forces JDownloader to run a check for new updates.
     * @returns {Promise<boolean>} A promise that resolves after the check is started.
     */
    async runUpdateCheck() {
        return await this.device.action(ENDPOINTS.update.runUpdateCheck.path);
    }

    /**
     * Checks if updates are currently available after a check has been performed.
     * @returns {Promise<boolean>} A promise that resolves to true if updates are available.
     */
    async isUpdateAvailable() {
        return await this.device.action(ENDPOINTS.update.isUpdateAvailable.path);
    }

    /**
     * Runs an update check and then returns whether an update is available.
     * @returns {Promise<boolean>} A promise that resolves to true if updates are available.
     */
    async updateAvailable() {
        await this.runUpdateCheck();
        return await this.isUpdateAvailable();
    }
}
