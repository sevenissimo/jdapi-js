import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides methods to handle Captcha challenges requested by hosters.
 */
export class Captcha {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = "/captcha";
    }

    /**
     * Lists all pending captcha challenges waiting for a solution.
     * @returns {Promise<Object[]>} A promise that resolves to an array of captcha objects.
     */
    async list() {
        return await this.device.action(ENDPOINTS.captcha.list.path, []);
    }

    /**
     * Retrieves detailed information, including the image (Base64 encoded), for a specific captcha challenge.
     * @param {number} captchaId - The ID of the captcha challenge.
     * @returns {Promise<Object>} A promise that resolves to the detailed captcha object.
     */
    async get(captchaId) {
        return await this.device.action(ENDPOINTS.captcha.get.path, [captchaId]);
    }

    /**
     * Submits a solution for a specific captcha challenge.
     * @param {number} captchaId - The ID of the captcha challenge.
     * @param {string} solution - The text solution for the captcha.
     * @returns {Promise<boolean>} A promise that resolves to true upon successful submission.
     */
    async solve(captchaId, solution) {
        return await this.device.action(ENDPOINTS.captcha.solve.path, [captchaId, solution]);
    }
}
