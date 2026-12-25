import { JDApiClient } from './client.js';

/**
 * Creates a small framework-agnostic client facade over JDApiClient:
 * connect once, pick a device (remembered via the optional session
 * store), and dispose everything with one call.
 * @param {Object} [options] - Client options (see JDApiClient) plus sessionStore.
 * @param {{save: Function, load: Function, clear: Function}} [options.sessionStore] - Optional store for non-secret selection data.
 * @returns {Object} Client facade with connect/getDevice/listDevices/disconnect/dispose and the raw api.
 */
export function createClient(options = {}) {
    const { sessionStore = null, ...clientOptions } = options;
    const api = new JDApiClient(clientOptions);

    return {
        /** @type {JDApiClient} The underlying client. */
        api,
        /**
         * Connects to the cloud API and remembers the account email (never the password).
         * @param {string} email - Account email.
         * @param {string} password - Account password.
         * @returns {Promise<Object>} Connection response.
         */
        async connect(email, password) {
            const response = await api.connectCloud(email, password);
            sessionStore?.save({ ...(sessionStore.load() ?? {}), email });
            return response;
        },
        /**
         * Lists devices known to the underlying client.
         * @returns {Object[] | null} Cached device list.
         */
        listDevices() {
            return api.listDevices();
        },
        /**
         * Returns a device handle by name/id, or the remembered/first device.
         * The selection is saved to the session store when available.
         * @param {string} [deviceName] - Device name.
         * @param {string} [deviceId] - Device id.
         * @returns {Object} Device handle.
         */
        getDevice(deviceName = undefined, deviceId = undefined) {
            const remembered = sessionStore?.load();
            const device = api.getDevice(deviceName ?? null, deviceId ?? remembered?.deviceId ?? null);
            if (sessionStore) {
                sessionStore.save({ ...(remembered ?? {}), deviceId: device.deviceId, deviceName: device.name });
            }
            return device;
        },
        /**
         * Disconnects from the cloud API.
         * @returns {Promise<Object>} Disconnect response.
         */
        async disconnect() {
            return await api.disconnect();
        },
        /**
         * Disposes the underlying client and all device handles. Idempotent.
         * @returns {Promise<void>}
         */
        async dispose() {
            await api.dispose();
        }
    };
}
