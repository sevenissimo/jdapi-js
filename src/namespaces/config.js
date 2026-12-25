import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides methods to read and modify configuration settings of JDownloader.
 */
export class Config {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = '/config';
    }

    /**
     * Lists all configurable settings interfaces.
     * @param {Object} [params=null] - Optional parameters for listing.
     * @returns {Promise<Object>} A promise that resolves to an object listing configuration interfaces.
     */
    async list(params = null) {
        return await this.device.action(ENDPOINTS.config.list.path, params ?? []);
    }

    /**
     * Lists possible values for an enum configuration type.
     * @param {string} type - The enum type name.
     * @returns {Promise<Object[]>} A promise that resolves to an array of possible enum values.
     */
    async listEnum(type) {
        return await this.device.action(ENDPOINTS.config.listEnum.path, [type]);
    }

    /**
     * Retrieves the current value of a specific configuration key.
     * @param {string} interfaceName - The name of the configuration interface (e.g., 'org.jdownloader.settings.GeneralSettings').
     * @param {string} storage - The storage name (e.g., 'default').
     * @param {string} key - The key of the configuration item.
     * @returns {Promise<any>} A promise that resolves to the configuration value (string, number, boolean, or object).
     */
    async get(interfaceName, storage, key) {
        const params = [interfaceName, storage, key];
        return await this.device.action(ENDPOINTS.config.get.path, params);
    }

    /**
     * Retrieves the default value of a specific configuration key.
     * @param {string} interfaceName - The name of the configuration interface.
     * @param {string} storage - The storage name.
     * @param {string} key - The key of the configuration item.
     * @returns {Promise<any>} A promise that resolves to the default configuration value.
     */
    async getDefault(interfaceName, storage, key) {
        const params = [interfaceName, storage, key];
        return await this.device.action(ENDPOINTS.config.getDefault.path, params);
    }

    /**
     * Queries configuration settings based on filtering criteria.
     * @param {Object[]} [params] - An array of query objects defining what data fields to retrieve and filter.
     * @returns {Promise<Object[]>} A promise that resolves to an array of matching configuration objects.
     */
    async query(params = [{
        "configInterface": "",
        "defaultValues": true,
        "description": true,
        "enumInfo": true,
        "includeExtensions": true,
        "pattern": "",
        "values": true
    }]) {
        return await this.device.action(ENDPOINTS.config.query.path, params);
    }

    /**
     * Resets a specific configuration key to its default value.
     * @param {string} interfaceName - The name of the configuration interface.
     * @param {string} storage - The storage name.
     * @param {string} key - The key of the configuration item to reset.
     * @returns {Promise<boolean>} A promise that resolves to true upon successful reset.
     */
    async reset(interfaceName, storage, key) {
        const params = [interfaceName, storage, key];
        return await this.device.action(ENDPOINTS.config.reset.path, params);
    }

    /**
     * Sets the value of a specific configuration key.
     * @param {string} interfaceName - The name of the configuration interface.
     * @param {string} storage - The storage name.
     * @param {string} key - The key of the configuration item to set.
     * @param {any} value - The new value (string, number, boolean, or object).
     * @returns {Promise<boolean>} A promise that resolves to true upon successful setting.
     */
    async set(interfaceName, storage, key, value) {
        const params = [interfaceName, storage, key, value];
        return await this.device.action(ENDPOINTS.config.set.path, params);
    }
}
