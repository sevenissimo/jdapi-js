import { ENDPOINTS } from './endpoints.js';

/**
 * @class
 * @description Provides methods to manage JDownloader dialogs (e.g., captchas, configuration prompts) that require user interaction.
 */
export class Dialog {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
        /** @type {JDDevice} */
        this.device = device;
        /** @type {string} */
        this.url = "/dialogs";
    }

    /**
     * Submits an answer to a pending dialog/prompt.
     * @param {number} id - The ID of the dialog to answer.
     * @param {Object} data - The answer data object specific to the dialog type.
     * @returns {Promise<boolean>} A promise that resolves to true if the answer was submitted.
     */
    async answer(id, data) {
        return await this.device.action(ENDPOINTS.dialog.answer.path, [id, data]);
    }

    /**
     * Retrieves detailed information about a specific dialog, optionally including the icon and properties.
     * @param {number} id - The ID of the dialog.
     * @param {boolean} [icon=true] - Whether to retrieve icon data.
     * @param {boolean} [properties=true] - Whether to retrieve properties data.
     * @returns {Promise<Object>} A promise that resolves to the detailed dialog object.
     */
    async get(id, icon = true, properties = true) {
        return await this.device.action(ENDPOINTS.dialog.get.path, [id, icon, properties]);
    }

    /**
     * Retrieves static information about a specific dialog type.
     * @param {string} dialogType - The type identifier of the dialog.
     * @returns {Promise<Object>} A promise that resolves to the type information object.
     */
    async getTypeInfo(dialogType) {
        return await this.device.action(ENDPOINTS.dialog.getTypeInfo.path, [dialogType]);
    }

    /**
     * Lists all currently active dialogs waiting for user input.
     * @returns {Promise<Object[]>} A promise that resolves to an array of active dialog objects.
     */
    async list() {
        return await this.device.action(ENDPOINTS.dialog.list.path);
    }
}
