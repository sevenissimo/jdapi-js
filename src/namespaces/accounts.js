import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides methods to manage JDownloader accounts (premium hoster accounts and basic authentication credentials) on a specific device.
 */
export class Accounts {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = "/accountsV2";
    }

    /**
     * Adds a new premium account to JDownloader.
     * @param {string} premiumHoster - The hoster name (e.g., 'uploaded.net').
     * @param {string} username - The username for the account.
     * @param {string} password - The password for the account.
     * @returns {Promise<Object>} A promise that resolves to the API response object.
     */
    async addAccount(premiumHoster, username, password) {
        const params = [premiumHoster, username, password];
        return await this.device.action(ENDPOINTS.accounts.addAccount.path, params);
    }

    /**
     * Adds basic authentication credentials (e.g., for file access via HTTP/FTP).
     * @param {string} type - The type of basic auth (e.g., 'HTTP', 'FTP').
     * @param {string} hostmask - The host or hostmask (e.g., 'example.com').
     * @param {string} username - The basic auth username.
     * @param {string} password - The basic auth password.
     * @returns {Promise<Object>} A promise that resolves to the API response object.
     */
    async addBasicAuth(type, hostmask, username, password) {
        const params = [type, hostmask, username, password];
        return await this.device.action(ENDPOINTS.accounts.addBasicAuth.path, params);
    }

    /**
     * Disables the specified accounts by their IDs.
     * @param {number[]} accountIds - List of account UUIDs (as numbers) to disable.
     * @returns {Promise<Object>} A promise that resolves to the API response object.
     */
    async disableAccounts(accountIds) {
        const params = [accountIds];
        return await this.device.action(ENDPOINTS.accounts.disableAccounts.path, params);
    }

    /**
     * Enables the specified accounts by their IDs.
     * @param {number[]} accountIds - List of account UUIDs (as numbers) to enable.
     * @returns {Promise<Object>} A promise that resolves to the API response object.
     */
    async enableAccounts(accountIds) {
        const params = [accountIds];
        return await this.device.action(ENDPOINTS.accounts.enableAccounts.path, params);
    }

    /**
     * Retrieves the URL for a specific premium hoster login page.
     * @param {string} hoster - The hoster name.
     * @returns {Promise<string>} A promise that resolves to the hoster URL string.
     */
    async getPremiumHosterUrl(hoster) {
        const params = [hoster];
        return await this.device.action(ENDPOINTS.accounts.getPremiumHosterUrl.path, params);
    }

    /**
     * Lists all premium accounts, optionally filtering the returned data fields.
     * @param {Object[]} [query] - An array of query objects defining what data fields to retrieve.
     * @returns {Promise<Object[]>} A promise that resolves to an array of account objects.
     */
    async listAccounts(query = [{
        "startAt": 0,
        "maxResults": -1,
        "userName": true,
        "validUntil": true,
        "trafficLeft": true,
        "trafficMax": true,
        "enabled": true,
        "valid": true,
        "error": false,
        "UUIDList": [],
    }]) {
        return await this.device.action(ENDPOINTS.accounts.listAccounts.path, query);
    }

    /**
     * Lists all configured basic authentication credentials.
     * @returns {Promise<Object[]>} A promise that resolves to an array of basic auth objects.
     */
    async listBasicAuth() {
        return await this.device.action(ENDPOINTS.accounts.listBasicAuth.path);
    }

    /**
     * Lists all supported premium hosters.
     * @returns {Promise<string[]>} A promise that resolves to an array of hoster names.
     */
    async listPremiumHoster() {
        return await this.device.action(ENDPOINTS.accounts.listPremiumHoster.path);
    }

    /**
     * Lists all URLs of supported premium hosters.
     * @returns {Promise<Object>} A promise that resolves to an object mapping hoster names to URLs.
     */
    async listPremiumHosterUrls() {
        return await this.device.action(ENDPOINTS.accounts.listPremiumHosterUrls.path);
    }

    /**
     * Forces a refresh check for the validity/traffic of the specified accounts.
     * @param {number[]} accountIds - List of account UUIDs (as numbers) to refresh.
     * @returns {Promise<Object>} A promise that resolves to the API response object.
     */
    async refreshAccounts(accountIds) {
        const params = [accountIds];
        return await this.device.action(ENDPOINTS.accounts.refreshAccounts.path, params);
    }

    /**
     * Removes the specified accounts by their IDs.
     * @param {number[]} accountIds - List of account UUIDs (as numbers) to remove.
     * @returns {Promise<Object>} A promise that resolves to the API response object.
     */
    async removeAccounts(accountIds) {
        const params = [accountIds];
        return await this.device.action(ENDPOINTS.accounts.removeAccounts.path, params);
    }

    /**
     * Removes the specified basic authentication entries by their IDs.
     * @param {number[]} accountIds - List of basic auth UUIDs (as numbers) to remove.
     * @returns {Promise<Object>} A promise that resolves to the API response object.
     */
    async removeBasicAuths(accountIds) {
        const params = [accountIds];
        return await this.device.action(ENDPOINTS.accounts.removeBasicAuths.path, params);
    }

    /**
     * Updates the username and/or password for an existing premium account.
     * @param {number} accountId - The account UUID (as a number).
     * @param {string} username - The new username.
     * @param {string} password - The new password.
     * @returns {Promise<Object>} A promise that resolves to the API response object.
     */
    async setUserNameAndPassword(accountId, username, password) {
        const params = [accountId, username, password];
        return await this.device.action(ENDPOINTS.accounts.setUserNameAndPassword.path, params);
    }

    /**
     * Updates an existing basic authentication entry.
     * @param {Object} basicAuth - The complete basic auth object with updated fields.
     * @returns {Promise<Object>} A promise that resolves to the API response object.
     */
    async updateBasicAuth(basicAuth) {
        return await this.device.action(ENDPOINTS.accounts.updateBasicAuth.path, [basicAuth]);
    }
}
