import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides methods to manage the Linkgrabber tab (the area where links are collected and analyzed before being added to the download queue).
 */
export class Linkgrabber {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = '/linkgrabberv2';
    }

    /**
     * Clears all links and packages from the Linkgrabber list.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async clearList() {
        return await this.device.action(ENDPOINTS.linkgrabber.clearList.path, [], "POST");
    }

    /**
     * Moves specific links and/or packages from the Linkgrabber to the Download List.
     * @param {number[]} linkIds - Array of link UUIDs (as numbers) to move.
     * @param {number[]} packageIds - Array of package UUIDs (as numbers) to move.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async moveToDownloadList(linkIds, packageIds) {
        const params = [linkIds, packageIds];
        return await this.device.action(ENDPOINTS.linkgrabber.moveToDownloadlist.path, params);
    }

    /**
     * Queries specific links within the Linkgrabber packages, optionally filtering the returned data fields.
     * @param {Object[]} [params] - An array of query objects defining what data fields to retrieve.
     * @returns {Promise<Object[]>} A promise that resolves to an array of link objects.
     */
    async queryLinks(params = [{
        "bytesTotal": true,
        "comment": true,
        "status": true,
        "enabled": true,
        "maxResults": -1,
        "startAt": 0,
        "hosts": true,
        "url": true,
        "availability": true,
        "variantIcon": true,
        "variantName": true,
        "variantID": true,
        "variants": true,
        "priority": true
    }]) {
        return await this.device.action(ENDPOINTS.linkgrabber.queryLinks.path, params);
    }

    /**
     * Cleans up the Linkgrabber list based on defined criteria (e.g., removing duplicates, offline links).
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
        return await this.device.action(ENDPOINTS.linkgrabber.cleanup.path, params);
    }

    /**
     * Adds a link container file (e.g., DLC, CCF, RSDF content as a base64 string) to the Linkgrabber.
     * @param {string} type_ - The type of container (e.g., 'DLC', 'TEXT').
     * @param {string} content - The file content (usually Base64 encoded).
     * @returns {Promise<Object>} A promise that resolves to the API response object.
     */
    async addContainer(type_, content) {
        const params = [type_, content];
        return await this.device.action(ENDPOINTS.linkgrabber.addContainer.path, params);
    }

    /**
     * Retrieves the final download URLs for specified links or packages.
     * @param {number[]} linkIds - Array of link UUIDs (as numbers).
     * @param {number[]} packageIds - Array of package UUIDs (as numbers).
     * @param {string} urlDisplayType - Specifies the format of the returned URL.
     * @returns {Promise<Object[]>} A promise that resolves to an array of URL objects.
     */
    async getDownloadUrls(linkIds, packageIds, urlDisplayType) {
        const params = [packageIds, linkIds, urlDisplayType];
        return await this.device.action(ENDPOINTS.linkgrabber.getDownloadUrls.path, params);
    }

    /**
     * Sets the priority for specified links or packages in the Linkgrabber.
     * @param {string} priority - The new priority (e.g., 'DEFAULT', 'HIGH', 'LOW').
     * @param {number[]} linkIds - Array of link UUIDs (as numbers).
     * @param {number[]} packageIds - Array of package UUIDs (as numbers).
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async setPriority(priority, linkIds, packageIds) {
        const params = [priority, linkIds, packageIds];
        return await this.device.action(ENDPOINTS.linkgrabber.setPriority.path, params);
    }

    /**
     * Enables or disables specified links or packages in the Linkgrabber.
     * @param {boolean} enable - True to enable, false to disable.
     * @param {number[]} linkIds - Array of link UUIDs (as numbers).
     * @param {number[]} packageIds - Array of package UUIDs (as numbers).
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async setEnabled(enable, linkIds, packageIds) {
        const params = [enable, linkIds, packageIds];
        return await this.device.action(ENDPOINTS.linkgrabber.setEnabled.path, params);
    }

    /**
     * Retrieves available variants (e.g., different file mirrors or download options) for links/packages.
     * @param {Object} params - Query parameters to select links/packages.
     * @returns {Promise<Object[]>} A promise that resolves to an array of link variant objects.
     */
    async getVariants(params) {
        return await this.device.action(ENDPOINTS.linkgrabber.getVariants.path, params);
    }

    /**
     * Adds raw links to the Linkgrabber, providing package and configuration details.
     * @param {Object[]} [params] - An array of link objects containing links, package name, passwords, etc.
     * @returns {Promise<Object>} A promise that resolves to the API response object.
     */
    async addLinks(params = [{
        "autostart": false,
        "links": null,
        "packageName": null,
        "extractPassword": null,
        "priority": "DEFAULT",
        "downloadPassword": null,
        "destinationFolder": null,
        "overwritePackagizerRules": false
    }]) {
        return await this.device.action(ENDPOINTS.linkgrabber.linkgrabberv2/addLinks.path, params);
    }

    /**
     * Checks if the Linkgrabber is currently busy collecting or analyzing links.
     * @returns {Promise<boolean>} A promise that resolves to true if collecting is in progress.
     */
    async isCollecting() {
        return await this.device.action(ENDPOINTS.linkgrabber.isCollecting.path);
    }

    /**
     * Removes specified links or packages from the Linkgrabber list.
     * @param {number[]} [linkIds] - Array of link UUIDs (as numbers) to remove.
     * @param {number[]} [packageIds] - Array of package UUIDs (as numbers) to remove.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async removeLinks(linkIds = [], packageIds = []) {
        const params = [linkIds, packageIds];
        return await this.device.action(ENDPOINTS.linkgrabber.removeLinks.path, params);
    }

    /**
     * Retrieves the count of packages currently in the Linkgrabber.
     * @returns {Promise<number>} A promise that resolves to the package count.
     */
    async getPackageCount() {
        return await this.device.action(ENDPOINTS.linkgrabber.linkgrabberv2/getPackageCount.path);
    }

    /**
     * Renames a specific package in the Linkgrabber.
     * @param {number} packageId - The UUID of the package to rename.
     * @param {string} newName - The new name for the package.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async renamePackage(packageId, newName) {
        const params = [packageId, newName];
        return await this.device.action(ENDPOINTS.linkgrabber.renamePackage.path, params);
    }

    /**
     * Queries packages in the Linkgrabber, optionally filtering the returned data fields.
     * @param {Object[]} [params] - An array of query objects defining what data fields to retrieve.
     * @returns {Promise<Object[]>} A promise that resolves to an array of package objects.
     */
    async queryPackages(params = [{
        "availableOfflineCount": true,
        "availableOnlineCount": true,
        "availableTempUnknownCount": true,
        "availableUnknownCount": true,
        "bytesTotal": true,
        "childCount": true,
        "comment": true,
        "enabled": true,
        "hosts": true,
        "maxResults": -1,
        "packageUUIDs": [],
        "priority": true,
        "saveTo": true,
        "startAt": 0,
        "status": true
    }]) {
        return await this.device.action(ENDPOINTS.linkgrabber.queryPackages.path, params);
    }

    /**
     * Renames a specific link within a package.
     * @param {number} linkId - The UUID of the link to rename.
     * @param {string} newName - The new name for the link.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async renameLink(linkId, newName) {
        const params = [linkId, newName];
        return await this.device.action(ENDPOINTS.linkgrabber.renameLink.path, params);
    }

    /**
     * Moves specified links into a brand new package with a defined name and path.
     * @param {number[]} linkIds - Array of link UUIDs (as numbers) to move.
     * @param {number[]} packageIds - Array of package UUIDs (as numbers) to move.
     * @param {string} newPkgName - The name of the new package.
     * @param {string} downloadPath - The download path for the new package.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async moveToNewPackage(linkIds, packageIds, newPkgName, downloadPath) {
        const params = [linkIds, packageIds, newPkgName, downloadPath];
        return await this.device.action(ENDPOINTS.linkgrabber.movetoNewPackage.path, params);
    }

    /**
     * Retrieves the API help documentation for the Linkgrabber V2 interface.
     * @returns {Promise<Object>} A promise that resolves to the help documentation object.
     */
    async help() {
        return await this.device.action(ENDPOINTS.linkgrabber.linkgrabberv2/help.path, [], "GET");
    }
    
    // NOTE: Other methods from the original structure (e.g., getChildrenChanged, getDownFolderHistorySelectBase, moveLinks, setVariant, movePackages, addVariantCopy) are implicitly omitted as they were not implemented in the base JS code.
}
