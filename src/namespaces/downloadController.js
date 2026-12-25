import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides methods to control the overall download process (start, stop, pause, speed).
 */
export class DownloadController {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = '/downloadcontroller';
    }

    /**
     * Starts all pending downloads in JDownloader.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async startDownloads() {
        return await this.device.action(ENDPOINTS.downloadController.start.path);
    }

    /**
     * Stops all active downloads in JDownloader.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async stopDownloads() {
        return await this.device.action(ENDPOINTS.downloadController.stop.path);
    }

    /**
     * Pauses or unpauses all downloads.
     * @param {boolean} value - True to pause, false to unpause.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async pauseDownloads(value) {
        const params = [value];
        return await this.device.action(ENDPOINTS.downloadController.pause.path, params);
    }

    /**
     * Retrieves the current aggregate download speed in Bytes per second.
     * @returns {Promise<number>} A promise that resolves to the current download speed (Bps).
     */
    async getSpeedInBytes() {
        return await this.device.action(ENDPOINTS.downloadController.getSpeedInBps.path);
    }

    /**
     * Forces the download of specific links or packages, interrupting the current queue order.
     * @param {number[]} linkIds - Array of link UUIDs (as numbers) to force download.
     * @param {number[]} packageIds - Array of package UUIDs (as numbers) to force download.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async forceDownload(linkIds, packageIds) {
        const params = [linkIds, packageIds];
        return await this.device.action(ENDPOINTS.downloadController.forceDownload.path, params);
    }

    /**
     * Retrieves the current state of the download controller (e.g., 'STOPPED', 'RUNNING', 'PAUSED').
     * @returns {Promise<string>} A promise that resolves to the current state string.
     */
    async getCurrentState() {
        return await this.device.action(ENDPOINTS.downloadController.getCurrentState.path);
    }
}
