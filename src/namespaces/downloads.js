import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides methods to manage the Downloads tab (the main download queue).
 */
export class Downloads {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = "/downloadsV2";
    }

    /**
     * Queries links within the download packages, optionally filtering the returned data fields.
     * @param {Object[]} [params] - An array of query objects defining what data fields to retrieve.
     * @returns {Promise<Object[]>} A promise that resolves to an array of link objects in the download queue.
     */
    async queryLinks(params = [{
        "addedDate": true,
        "bytesLoaded": true,
        "bytesTotal": true,
        "comment": true,
        "enabled": true,
        "eta": true,
        "extractionStatus": true,
        "finished": true,
        "finishedDate": true,
        "host": true,
        "jobUUIDs": [],
        "maxResults": -1,
        "packageUUIDs": [],
        "password": true,
        "priority": true,
        "running": true,
        "skipped": true,
        "speed": true,
        "startAt": 0,
        "status": true,
        "url": true
    }]) {
        return await this.device.action(ENDPOINTS.downloads.queryLinks.path, params);
    }

    /**
     * Queries packages in the download list, optionally filtering the returned data fields.
     * @param {Object[]} [params] - An array of query objects defining what data fields to retrieve.
     * @returns {Promise<Object[]>} A promise that resolves to an array of package objects in the download queue.
     */
    async queryPackages(params = [{
        "bytesLoaded": true,
        "bytesTotal": true,
        "childCount": true,
        "comment": true,
        "enabled": true,
        "eta": true,
        "finished": true,
        "hosts": true,
        "maxResults": -1,
        "packageUUIDs": [],
        "priority": true,
        "running": true,
        "saveTo": true,
        "speed": true,
        "startAt": 0,
        "status": true
    }]) {
        return await this.device.action(ENDPOINTS.downloads.queryPackages.path, params);
    }

    /**
     * Cleans up the Download list based on defined criteria (e.g., removing completed, failed, or offline links).
     * @param {string} action - The cleanup action to perform.
     * @param {string} mode - The cleanup mode.
     * @param {string} selectionType - Defines if cleanup applies to links, packages, or both.
     * @param {number[]} [linkIds] - Optional array of specific link UUIDs to target.
     * @param {number[]} [packageIds] - Optional array of specific package UUIDs to target.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async cleanup(action, mode, selectionType, linkIds = [], packageIds = []) {
        let params = [linkIds, packageIds];
        params = params.concat([action, mode, selectionType]);
        return await this.device.action(ENDPOINTS.downloads.cleanup.path, params);
    }

    /**
     * Enables or disables specified links or packages in the download list.
     * @param {boolean} enable - True to enable, false to disable.
     * @param {number[]} linkIds - Array of link UUIDs (as numbers).
     * @param {number[]} packageIds - Array of package UUIDs (as numbers).
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async setEnabled(enable, linkIds, packageIds) {
        const params = [enable, linkIds, packageIds];
        return await this.device.action(ENDPOINTS.downloads.setEnabled.path, params);
    }

    /**
     * Forces the download of specific links or packages, interrupting the current queue order.
     * @param {number[]} [linkIds] - Array of link UUIDs (as numbers) to force download.
     * @param {number[]} [packageIds] - Array of package UUIDs (as numbers) to force download.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async forceDownload(linkIds = [], packageIds = []) {
        const params = [linkIds, packageIds];
        return await this.device.action(ENDPOINTS.downloads.forceDownload.path, params);
    }

    /**
     * Sets the download directory for specified packages.
     * @param {string} directory - The new absolute download path.
     * @param {number[]} [packageIds] - Array of package UUIDs (as numbers) to update.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async setDlLocation(directory, packageIds = []) {
        const params = [directory, packageIds];
        return await this.device.action(ENDPOINTS.downloads.setDownloadDirectory.path, params);
    }

    /**
     * Removes specified links or packages from the download list (moving them to the trash).
     * @param {number[]} [linkIds] - Array of link UUIDs (as numbers) to remove.
     * @param {number[]} [packageIds] - Array of package UUIDs (as numbers) to remove.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async removeLinks(linkIds = [], packageIds = []) {
        const params = [linkIds, packageIds];
        return await this.device.action(ENDPOINTS.downloads.removeLinks.path, params);
    }

    /**
     * Resets the download status of specified links/packages, allowing them to be downloaded again.
     * @param {number[]} linkIds - Array of link UUIDs (as numbers) to reset.
     * @param {number[]} packageIds - Array of package UUIDs (as numbers) to reset.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async resetLinks(linkIds, packageIds) {
        const params = [linkIds, packageIds];
        return await this.device.action(ENDPOINTS.downloads.resetLinks.path, params);
    }

    /**
     * Moves specified links into a brand new package within the download list.
     * @param {number[]} linkIds - Array of link UUIDs (as numbers) to move.
     * @param {number[]} packageIds - Array of package UUIDs (as numbers) to move.
     * @param {string} newPkgName - The name of the new package.
     * @param {string} downloadPath - The download path for the new package.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async moveToNewPackage(linkIds, packageIds, newPkgName, downloadPath) {
        const params = [linkIds, packageIds, newPkgName, downloadPath];
        return await this.device.action(ENDPOINTS.downloads.movetoNewPackage.path, params);
    }
}
