import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides basic information about the JDownloader core itself.
 */
export class JD {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = '/jd';
    }

    /**
     * Retrieves the current core revision number of the JDownloader client.
     * @returns {Promise<number>} A promise that resolves to the core revision number.
     */
    async getCoreRevision() {
        return await this.device.action(ENDPOINTS.jd.getCoreRevision.path);
    }
}
