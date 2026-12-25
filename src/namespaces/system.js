import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides methods for system-level operations on the JDownloader client (e.g., shutdown, restart, hibernation).
 */
export class System {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = '/system';
    }

    /**
     * Stops JDownloader (exits the application).
     * @returns {Promise<boolean>} A promise that resolves to true if the operation was initiated successfully.
     */
    async exitJD() {
        return await this.device.action(ENDPOINTS.system.exitJD.path);
    }

    /**
     * Restarts the JDownloader application.
     * @returns {Promise<boolean>} A promise that resolves to true if the operation was initiated successfully.
     */
    async restartJD() {
        return await this.device.action(ENDPOINTS.system.restartJD.path);
    }

    /**
     * Commands the underlying operating system to hibernate (suspend to disk).
     * @returns {Promise<boolean>} A promise that resolves to true if the operation was initiated successfully.
     */
    async hibernateOS() {
        return await this.device.action(ENDPOINTS.system.hibernateOS.path);
    }

    /**
     * Commands the underlying operating system to shutdown.
     * @param {boolean} force - If true, forces the shutdown, bypassing confirmation dialogues.
     * @returns {Promise<boolean>} A promise that resolves to true if the operation was initiated successfully.
     */
    async shutdownOS(force) {
        const params = [force];
        return await this.device.action(ENDPOINTS.system.shutdownOS.path, params);
    }

    /**
     * Commands the underlying operating system to standby (suspend to RAM).
     * @returns {Promise<boolean>} A promise that resolves to true if the operation was initiated successfully.
     */
    async standbyOS() {
        return await this.device.action(ENDPOINTS.system.standbyOS.path);
    }

    /**
     * Retrieves storage information about the file system where JDownloader is running,
     * including free and total space.
     * @returns {Promise<Object>} A promise that resolves to an object containing storage details.
     */
    async getStorageInfo() {
        return await this.device.action(ENDPOINTS.system.getStorageInfos.path);
    }
}
