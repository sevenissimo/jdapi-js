/**
 * Prepares parameters for transmission in a POST request.
 * Objects are serialized to JSON strings for the cloud API; booleans and
 * numbers are JSON-encoded as well. `null`/`undefined` become real JSON null.
 * @param {any[] | null} params - Raw parameter list.
 * @param {string} connectionType - 'myjd' (cloud) or 'remoteapi' (direct).
 * @returns {any[] | null} Adapted parameter list.
 */
export function adaptParamsForRequest(params, connectionType) {
    if (params === null) return null;
    let paramsRequest = [];
    for (const param of params) {
        if (param === null || param === undefined) {
            paramsRequest.push(null);
        } else if (typeof param === 'string') {
            paramsRequest.push(param);
        } else if (Array.isArray(param)) {
            paramsRequest.push(adaptParamsForRequest(param, connectionType));
        } else if (typeof param === 'object' && connectionType === 'remoteapi') {
            paramsRequest.push(param);
        } else if (typeof param === 'object') {
            paramsRequest.push(JSON.stringify(param));
        } else if (typeof param === 'boolean' || typeof param === 'number') {
            paramsRequest.push(JSON.stringify(param));
        } else {
            paramsRequest.push(String(param));
        }
    }
    return paramsRequest;
}

/**
 * Builds the JSON request envelope sent (encrypted) to the API.
 * @param {Object} args - Envelope parts.
 * @param {number} args.apiVersion - API version.
 * @param {string} args.path - Endpoint path.
 * @param {any[] | null} args.params - Raw parameters.
 * @param {number} args.rid - Request id.
 * @param {string} args.connectionType - 'myjd' or 'remoteapi'.
 * @returns {string} JSON envelope text.
 */
export function buildRequestBody({ apiVersion, path, params, rid, connectionType }) {
    return JSON.stringify({
        apiVer: apiVersion,
        url: path,
        params: adaptParamsForRequest(params, connectionType),
        rid: rid
    });
}
