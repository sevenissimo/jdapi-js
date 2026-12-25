import { JDApiClient } from './client.js';
import { MYJDDeviceNotFoundException } from './exception.js';

function safeLoad(sessionStore) {
    try {
        return sessionStore?.load() ?? null;
    } catch (e) {
        return null;
    }
}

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
            sessionStore?.save({ ...(safeLoad(sessionStore) ?? {}), email });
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
            const remembered = safeLoad(sessionStore);
            let device;
            if (deviceName !== undefined || deviceId !== undefined) {
                // Explicit selection always wins over the remembered one.
                device = api.getDevice(deviceName ?? null, deviceId ?? null);
            } else {
                const candidates = [];
                if (remembered?.deviceId) candidates.push([null, remembered.deviceId]);
                if (remembered?.deviceName) candidates.push([remembered.deviceName, null]);
                candidates.push([null, null]);
                for (const [name, id] of candidates) {
                    try {
                        device = api.getDevice(name, id);
                        break;
                    } catch (e) {
                        if (!(e instanceof MYJDDeviceNotFoundException)) throw e;
                    }
                }
                if (!device) {
                    throw new MYJDDeviceNotFoundException("Device not found\n");
                }
            }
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
