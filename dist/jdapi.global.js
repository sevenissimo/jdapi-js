var JDApi = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/browser.js
  var browser_exports = {};
  __export(browser_exports, {
    Accounts: () => Accounts,
    Captcha: () => Captcha,
    Config: () => Config,
    Dialog: () => Dialog,
    DownloadController: () => DownloadController,
    Downloads: () => Downloads,
    EXCEPTION_API_COMMAND_NOT_FOUND: () => EXCEPTION_API_COMMAND_NOT_FOUND,
    EXCEPTION_API_INTERFACE_NOT_FOUND: () => EXCEPTION_API_INTERFACE_NOT_FOUND,
    EXCEPTION_AUTH_FAILED: () => EXCEPTION_AUTH_FAILED,
    EXCEPTION_BAD_PARAMETERS: () => EXCEPTION_BAD_PARAMETERS,
    EXCEPTION_BAD_REQUEST: () => EXCEPTION_BAD_REQUEST,
    EXCEPTION_CHALLENGE_FAILED: () => EXCEPTION_CHALLENGE_FAILED,
    EXCEPTION_DEVICE: () => EXCEPTION_DEVICE,
    EXCEPTION_EMAIL_FORBIDDEN: () => EXCEPTION_EMAIL_FORBIDDEN,
    EXCEPTION_EMAIL_INVALID: () => EXCEPTION_EMAIL_INVALID,
    EXCEPTION_ERROR_EMAIL_NOT_CONFIRMED: () => EXCEPTION_ERROR_EMAIL_NOT_CONFIRMED,
    EXCEPTION_FAILED: () => EXCEPTION_FAILED,
    EXCEPTION_FILE_NOT_FOUND: () => EXCEPTION_FILE_NOT_FOUND,
    EXCEPTION_INTERNAL_SERVER_ERROR: () => EXCEPTION_INTERNAL_SERVER_ERROR,
    EXCEPTION_MAINTENANCE: () => EXCEPTION_MAINTENANCE,
    EXCEPTION_METHOD_FORBIDDEN: () => EXCEPTION_METHOD_FORBIDDEN,
    EXCEPTION_MYJD: () => EXCEPTION_MYJD,
    EXCEPTION_OFFLINE: () => EXCEPTION_OFFLINE,
    EXCEPTION_OUTDATED: () => EXCEPTION_OUTDATED,
    EXCEPTION_OVERLOAD: () => EXCEPTION_OVERLOAD,
    EXCEPTION_SESSION: () => EXCEPTION_SESSION,
    EXCEPTION_STORAGE_ALREADY_EXISTS: () => EXCEPTION_STORAGE_ALREADY_EXISTS,
    EXCEPTION_STORAGE_INVALID_KEY: () => EXCEPTION_STORAGE_INVALID_KEY,
    EXCEPTION_STORAGE_INVALID_STORAGEID: () => EXCEPTION_STORAGE_INVALID_STORAGEID,
    EXCEPTION_STORAGE_KEY_NOT_FOUND: () => EXCEPTION_STORAGE_KEY_NOT_FOUND,
    EXCEPTION_STORAGE_LIMIT_REACHED: () => EXCEPTION_STORAGE_LIMIT_REACHED,
    EXCEPTION_STORAGE_NOT_FOUND: () => EXCEPTION_STORAGE_NOT_FOUND,
    EXCEPTION_TOKEN_INVALID: () => EXCEPTION_TOKEN_INVALID,
    EXCEPTION_TOO_MANY_REQUESTS: () => EXCEPTION_TOO_MANY_REQUESTS,
    EXCEPTION_UNKNOWN: () => EXCEPTION_UNKNOWN,
    Extension: () => Extension,
    JD: () => JD,
    JDApiClient: () => JDApiClient,
    JDDevice: () => JDDevice,
    Linkgrabber: () => Linkgrabber,
    MYJDApiCommandNotFoundException: () => MYJDApiCommandNotFoundException,
    MYJDApiException: () => MYJDApiException,
    MYJDApiInterfaceNotFoundException: () => MYJDApiInterfaceNotFoundException,
    MYJDAuthFailedException: () => MYJDAuthFailedException,
    MYJDBadParametersException: () => MYJDBadParametersException,
    MYJDBadRequestException: () => MYJDBadRequestException,
    MYJDChallengeFailedException: () => MYJDChallengeFailedException,
    MYJDConnectionException: () => MYJDConnectionException,
    MYJDDecodeException: () => MYJDDecodeException,
    MYJDDeviceNotFoundException: () => MYJDDeviceNotFoundException,
    MYJDEmailForbiddenException: () => MYJDEmailForbiddenException,
    MYJDEmailInvalidException: () => MYJDEmailInvalidException,
    MYJDErrorEmailNotConfirmedException: () => MYJDErrorEmailNotConfirmedException,
    MYJDException: () => MYJDException,
    MYJDFailedException: () => MYJDFailedException,
    MYJDFileNotFoundException: () => MYJDFileNotFoundException,
    MYJDInternalServerErrorException: () => MYJDInternalServerErrorException,
    MYJDMaintenanceException: () => MYJDMaintenanceException,
    MYJDMethodForbiddenException: () => MYJDMethodForbiddenException,
    MYJDOfflineException: () => MYJDOfflineException,
    MYJDOutdatedException: () => MYJDOutdatedException,
    MYJDOverloadException: () => MYJDOverloadException,
    MYJDSessionException: () => MYJDSessionException,
    MYJDStorageAlreadyExistsException: () => MYJDStorageAlreadyExistsException,
    MYJDStorageInvalidKeyException: () => MYJDStorageInvalidKeyException,
    MYJDStorageInvalidStorageIdException: () => MYJDStorageInvalidStorageIdException,
    MYJDStorageKeyNotFoundException: () => MYJDStorageKeyNotFoundException,
    MYJDStorageLimitReachedException: () => MYJDStorageLimitReachedException,
    MYJDStorageNotFoundException: () => MYJDStorageNotFoundException,
    MYJDTokenInvalidException: () => MYJDTokenInvalidException,
    MYJDTooManyRequestsException: () => MYJDTooManyRequestsException,
    MYJDUnknownException: () => MYJDUnknownException,
    Reconnect: () => Reconnect,
    System: () => System,
    Toolbar: () => Toolbar,
    Update: () => Update,
    createBrowserSessionStore: () => createBrowserSessionStore,
    createClient: () => createClient,
    createSessionStore: () => createSessionStore
  });

  // src/const.js
  var EXCEPTION_MYJD = "MYJD";
  var EXCEPTION_DEVICE = "DEVICE";
  var EXCEPTION_API_COMMAND_NOT_FOUND = "API_COMMAND_NOT_FOUND";
  var EXCEPTION_API_INTERFACE_NOT_FOUND = "API_INTERFACE_NOT_FOUND";
  var EXCEPTION_AUTH_FAILED = "AUTH_FAILED";
  var EXCEPTION_BAD_PARAMETERS = "BAD_PARAMETERS";
  var EXCEPTION_BAD_REQUEST = "BAD_REQUEST";
  var EXCEPTION_CHALLENGE_FAILED = "CHALLENGE_FAILED";
  var EXCEPTION_EMAIL_FORBIDDEN = "EMAIL_FORBIDDEN";
  var EXCEPTION_EMAIL_INVALID = "EMAIL_INVALID";
  var EXCEPTION_ERROR_EMAIL_NOT_CONFIRMED = "ERROR_EMAIL_NOT_CONFIRMED";
  var EXCEPTION_FAILED = "FAILED";
  var EXCEPTION_FILE_NOT_FOUND = "FILE_NOT_FOUND";
  var EXCEPTION_INTERNAL_SERVER_ERROR = "INTERNAL_SERVER_ERROR";
  var EXCEPTION_MAINTENANCE = "MAINTENANCE";
  var EXCEPTION_METHOD_FORBIDDEN = "METHOD_FORBIDDEN";
  var EXCEPTION_OFFLINE = "OFFLINE";
  var EXCEPTION_OUTDATED = "OUTDATED";
  var EXCEPTION_OVERLOAD = "OVERLOAD";
  var EXCEPTION_SESSION = "SESSION";
  var EXCEPTION_STORAGE_ALREADY_EXISTS = "STORAGE_ALREADY_EXISTS";
  var EXCEPTION_STORAGE_INVALID_KEY = "STORAGE_INVALID_KEY";
  var EXCEPTION_STORAGE_INVALID_STORAGEID = "STORAGE_INVALID_STORAGEID";
  var EXCEPTION_STORAGE_KEY_NOT_FOUND = "STORAGE_KEY_NOT_FOUND";
  var EXCEPTION_STORAGE_LIMIT_REACHED = "STORAGE_LIMIT_REACHED";
  var EXCEPTION_STORAGE_NOT_FOUND = "STORAGE_NOT_FOUND";
  var EXCEPTION_TOKEN_INVALID = "TOKEN_INVALID";
  var EXCEPTION_TOO_MANY_REQUESTS = "TOO_MANY_REQUESTS";
  var EXCEPTION_UNKNOWN = "UNKNOWN";

  // src/exception.js
  var MYJDException = class extends Error {
    constructor(message) {
      super(message);
      this.name = this.constructor.name;
    }
  };
  var MYJDConnectionException = class extends MYJDException {
  };
  var MYJDDeviceNotFoundException = class extends MYJDException {
  };
  var MYJDDecodeException = class extends MYJDException {
  };
  var MYJDApiException = class extends MYJDException {
    constructor(exceptionSource, ...args) {
      super(...args);
      this.source = exceptionSource.toUpperCase();
    }
    static getException(exceptionSource, exceptionType = EXCEPTION_UNKNOWN, ...args) {
      const ExceptionClass = EXCEPTION_CLASSES[exceptionType.toUpperCase()] || MYJDUnknownException;
      return new ExceptionClass(exceptionSource, ...args);
    }
  };
  var MYJDApiCommandNotFoundException = class extends MYJDApiException {
  };
  var MYJDApiInterfaceNotFoundException = class extends MYJDApiException {
  };
  var MYJDAuthFailedException = class extends MYJDApiException {
  };
  var MYJDBadParametersException = class extends MYJDApiException {
  };
  var MYJDBadRequestException = class extends MYJDApiException {
  };
  var MYJDChallengeFailedException = class extends MYJDApiException {
  };
  var MYJDEmailForbiddenException = class extends MYJDApiException {
  };
  var MYJDEmailInvalidException = class extends MYJDApiException {
  };
  var MYJDErrorEmailNotConfirmedException = class extends MYJDApiException {
  };
  var MYJDFailedException = class extends MYJDApiException {
  };
  var MYJDFileNotFoundException = class extends MYJDApiException {
  };
  var MYJDInternalServerErrorException = class extends MYJDApiException {
  };
  var MYJDMaintenanceException = class extends MYJDApiException {
  };
  var MYJDMethodForbiddenException = class extends MYJDApiException {
  };
  var MYJDOfflineException = class extends MYJDApiException {
  };
  var MYJDOutdatedException = class extends MYJDApiException {
  };
  var MYJDOverloadException = class extends MYJDApiException {
  };
  var MYJDSessionException = class extends MYJDApiException {
  };
  var MYJDStorageAlreadyExistsException = class extends MYJDApiException {
  };
  var MYJDStorageInvalidKeyException = class extends MYJDApiException {
  };
  var MYJDStorageInvalidStorageIdException = class extends MYJDApiException {
  };
  var MYJDStorageKeyNotFoundException = class extends MYJDApiException {
  };
  var MYJDStorageLimitReachedException = class extends MYJDApiException {
  };
  var MYJDStorageNotFoundException = class extends MYJDApiException {
  };
  var MYJDTokenInvalidException = class extends MYJDApiException {
  };
  var MYJDTooManyRequestsException = class extends MYJDApiException {
  };
  var MYJDUnknownException = class extends MYJDApiException {
  };
  var EXCEPTION_CLASSES = {
    [EXCEPTION_API_COMMAND_NOT_FOUND]: MYJDApiCommandNotFoundException,
    [EXCEPTION_API_INTERFACE_NOT_FOUND]: MYJDApiInterfaceNotFoundException,
    [EXCEPTION_AUTH_FAILED]: MYJDAuthFailedException,
    [EXCEPTION_BAD_PARAMETERS]: MYJDBadParametersException,
    [EXCEPTION_BAD_REQUEST]: MYJDBadRequestException,
    [EXCEPTION_CHALLENGE_FAILED]: MYJDChallengeFailedException,
    [EXCEPTION_EMAIL_FORBIDDEN]: MYJDEmailForbiddenException,
    [EXCEPTION_EMAIL_INVALID]: MYJDEmailInvalidException,
    [EXCEPTION_ERROR_EMAIL_NOT_CONFIRMED]: MYJDErrorEmailNotConfirmedException,
    [EXCEPTION_FAILED]: MYJDFailedException,
    [EXCEPTION_FILE_NOT_FOUND]: MYJDFileNotFoundException,
    [EXCEPTION_INTERNAL_SERVER_ERROR]: MYJDInternalServerErrorException,
    [EXCEPTION_MAINTENANCE]: MYJDMaintenanceException,
    [EXCEPTION_METHOD_FORBIDDEN]: MYJDMethodForbiddenException,
    [EXCEPTION_OFFLINE]: MYJDOfflineException,
    [EXCEPTION_OUTDATED]: MYJDOutdatedException,
    [EXCEPTION_OVERLOAD]: MYJDOverloadException,
    [EXCEPTION_SESSION]: MYJDSessionException,
    [EXCEPTION_STORAGE_ALREADY_EXISTS]: MYJDStorageAlreadyExistsException,
    [EXCEPTION_STORAGE_INVALID_KEY]: MYJDStorageInvalidKeyException,
    [EXCEPTION_STORAGE_INVALID_STORAGEID]: MYJDStorageInvalidStorageIdException,
    [EXCEPTION_STORAGE_KEY_NOT_FOUND]: MYJDStorageKeyNotFoundException,
    [EXCEPTION_STORAGE_LIMIT_REACHED]: MYJDStorageLimitReachedException,
    [EXCEPTION_STORAGE_NOT_FOUND]: MYJDStorageNotFoundException,
    [EXCEPTION_TOKEN_INVALID]: MYJDTokenInvalidException,
    [EXCEPTION_TOO_MANY_REQUESTS]: MYJDTooManyRequestsException,
    [EXCEPTION_UNKNOWN]: MYJDUnknownException
  };

  // src/namespaces/endpoints.js
  var ENDPOINTS = {
    "accounts": {
      "addAccount": {
        "path": "/accountsV2/addAccount"
      },
      "addBasicAuth": {
        "path": "/accountsV2/addBasicAuth"
      },
      "disableAccounts": {
        "path": "/accountsV2/disableAccounts"
      },
      "enableAccounts": {
        "path": "/accountsV2/enableAccounts"
      },
      "getPremiumHosterUrl": {
        "path": "/accountsV2/getPremiumHosterUrl"
      },
      "listAccounts": {
        "path": "/accountsV2/listAccounts"
      },
      "listBasicAuth": {
        "path": "/accountsV2/listBasicAuth"
      },
      "listPremiumHoster": {
        "path": "/accountsV2/listPremiumHoster"
      },
      "listPremiumHosterUrls": {
        "path": "/accountsV2/listPremiumHosterUrls"
      },
      "refreshAccounts": {
        "path": "/accountsV2/refreshAccounts"
      },
      "removeAccounts": {
        "path": "/accountsV2/removeAccounts"
      },
      "removeBasicAuths": {
        "path": "/accountsV2/removeBasicAuths"
      },
      "setUserNameAndPassword": {
        "path": "/accountsV2/setUserNameAndPassword"
      },
      "updateBasicAuth": {
        "path": "/accountsV2/updateBasicAuth"
      }
    },
    "system": {
      "exitJD": {
        "path": "/system/exitJD"
      },
      "restartJD": {
        "path": "/system/restartJD"
      },
      "hibernateOS": {
        "path": "/system/hibernateOS"
      },
      "shutdownOS": {
        "path": "/system/shutdownOS"
      },
      "standbyOS": {
        "path": "/system/standbyOS"
      },
      "getStorageInfos": {
        "path": "/system/getStorageInfos?path"
      }
    },
    "jd": {
      "getCoreRevision": {
        "path": "/jd/getCoreRevision"
      }
    },
    "update": {
      "restartAndUpdate": {
        "path": "/update/restartAndUpdate"
      },
      "runUpdateCheck": {
        "path": "/update/runUpdateCheck"
      },
      "isUpdateAvailable": {
        "path": "/update/isUpdateAvailable"
      }
    },
    "config": {
      "list": {
        "path": "/config/list"
      },
      "listEnum": {
        "path": "/config/listEnum"
      },
      "get": {
        "path": "/config/get"
      },
      "getDefault": {
        "path": "/config/getDefault"
      },
      "query": {
        "path": "/config/query"
      },
      "reset": {
        "path": "/config/reset"
      },
      "set": {
        "path": "/config/set"
      }
    },
    "downloadController": {
      "start": {
        "path": "/downloadcontroller/start"
      },
      "stop": {
        "path": "/downloadcontroller/stop"
      },
      "pause": {
        "path": "/downloadcontroller/pause"
      },
      "getSpeedInBps": {
        "path": "/downloadcontroller/getSpeedInBps"
      },
      "forceDownload": {
        "path": "/downloadcontroller/forceDownload"
      },
      "getCurrentState": {
        "path": "/downloadcontroller/getCurrentState"
      }
    },
    "extension": {
      "list": {
        "path": "/extensions/list"
      },
      "install": {
        "path": "/extensions/install"
      },
      "isInstalled": {
        "path": "/extensions/isInstalled"
      },
      "isEnabled": {
        "path": "/extensions/isEnabled"
      },
      "setEnabled": {
        "path": "/extensions/setEnabled"
      }
    },
    "dialog": {
      "answer": {
        "path": "/dialogs/answer"
      },
      "get": {
        "path": "/dialogs/get"
      },
      "getTypeInfo": {
        "path": "/dialogs/getTypeInfo"
      },
      "list": {
        "path": "/dialogs/list"
      }
    },
    "linkgrabber": {
      "clearList": {
        "path": "/linkgrabberv2/clearList"
      },
      "moveToDownloadlist": {
        "path": "/linkgrabberv2/moveToDownloadlist"
      },
      "queryLinks": {
        "path": "/linkgrabberv2/queryLinks"
      },
      "cleanup": {
        "path": "/linkgrabberv2/cleanup"
      },
      "addContainer": {
        "path": "/linkgrabberv2/addContainer"
      },
      "getDownloadUrls": {
        "path": "/linkgrabberv2/getDownloadUrls"
      },
      "setPriority": {
        "path": "/linkgrabberv2/setPriority"
      },
      "setEnabled": {
        "path": "/linkgrabberv2/setEnabled"
      },
      "getVariants": {
        "path": "/linkgrabberv2/getVariants"
      },
      "isCollecting": {
        "path": "/linkgrabberv2/isCollecting"
      },
      "removeLinks": {
        "path": "/linkgrabberv2/removeLinks"
      },
      "renamePackage": {
        "path": "/linkgrabberv2/renamePackage"
      },
      "queryPackages": {
        "path": "/linkgrabberv2/queryPackages"
      },
      "renameLink": {
        "path": "/linkgrabberv2/renameLink"
      },
      "movetoNewPackage": {
        "path": "/linkgrabberv2/movetoNewPackage"
      },
      "addLinks": {
        "path": "/linkgrabberv2/addLinks"
      },
      "getPackageCount": {
        "path": "/linkgrabberv2/getPackageCount"
      },
      "help": {
        "path": "/linkgrabberv2/help"
      }
    },
    "downloads": {
      "queryLinks": {
        "path": "/downloadsV2/queryLinks"
      },
      "queryPackages": {
        "path": "/downloadsV2/queryPackages"
      },
      "cleanup": {
        "path": "/downloadsV2/cleanup"
      },
      "setEnabled": {
        "path": "/downloadsV2/setEnabled"
      },
      "forceDownload": {
        "path": "/downloadsV2/forceDownload"
      },
      "setDownloadDirectory": {
        "path": "/downloadsV2/setDownloadDirectory"
      },
      "removeLinks": {
        "path": "/downloadsV2/removeLinks"
      },
      "resetLinks": {
        "path": "/downloadsV2/resetLinks"
      },
      "movetoNewPackage": {
        "path": "/downloadsV2/movetoNewPackage"
      }
    },
    "captcha": {
      "list": {
        "path": "/captcha/list"
      },
      "get": {
        "path": "/captcha/get"
      },
      "solve": {
        "path": "/captcha/solve"
      }
    },
    "reconnect": {
      "doReconnect": {
        "path": "/reconnect/doReconnect"
      }
    },
    "toolbar": {
      "getStatus": {
        "path": "/toolbar/getStatus"
      },
      "toggleDownloadSpeedLimit": {
        "path": "/toolbar/toggleDownloadSpeedLimit"
      }
    },
    "core": {
      "connect": {
        "path": "/my/connect"
      },
      "reconnect": {
        "path": "/my/reconnect"
      },
      "disconnect": {
        "path": "/my/disconnect"
      },
      "listdevices": {
        "path": "/my/listdevices"
      },
      "ping": {
        "path": "/device/ping"
      },
      "getDirectConnectionInfos": {
        "path": "/device/getDirectConnectionInfos"
      }
    }
  };

  // src/namespaces/accounts.js
  var Accounts = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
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
      "UUIDList": []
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
  };

  // src/namespaces/captcha.js
  var Captcha = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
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
  };

  // src/namespaces/config.js
  var Config = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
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
  };

  // src/namespaces/dialog.js
  var Dialog = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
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
  };

  // src/namespaces/downloadController.js
  var DownloadController = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
    }
    /**
     * Starts all pending downloads in JDownloader.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async startDownloads() {
      return await this.device.action(ENDPOINTS.downloadController.start.path);
    }
    /**
     * Stops all active downloads in JDownloader.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async stopDownloads() {
      return await this.device.action(ENDPOINTS.downloadController.stop.path);
    }
    /**
     * Pauses or unpauses all downloads.
     * @param {boolean} value - True to pause, false to unpause.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async pauseDownloads(value) {
      const params = [value];
      return await this.device.action(ENDPOINTS.downloadController.pause.path, params);
    }
    /**
     * Retrieves the current aggregate download speed in Bytes per second.
     * @returns {Promise<number>} A promise that resolves to the current download speed (Bps).
     */
    async getSpeedInBytes() {
      return await this.device.action(ENDPOINTS.downloadController.getSpeedInBps.path);
    }
    /**
     * Forces the download of specific links or packages, interrupting the current queue order.
     * @param {number[]} linkIds - Array of link UUIDs (as numbers) to force download.
     * @param {number[]} packageIds - Array of package UUIDs (as numbers) to force download.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async forceDownload(linkIds, packageIds) {
      const params = [linkIds, packageIds];
      return await this.device.action(ENDPOINTS.downloadController.forceDownload.path, params);
    }
    /**
     * Retrieves the current state of the download controller (e.g., 'STOPPED', 'RUNNING', 'PAUSED').
     * @returns {Promise<string>} A promise that resolves to the current state string.
     */
    async getCurrentState() {
      return await this.device.action(ENDPOINTS.downloadController.getCurrentState.path);
    }
  };

  // src/namespaces/downloads.js
  var Downloads = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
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
  };

  // src/namespaces/extension.js
  var Extension = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
    }
    /**
     * Lists all installed and available extensions, optionally filtering the returned data.
     * @param {Object[]} [params] - An array of query objects defining data fields to retrieve.
     * @returns {Promise<Object[]>} A promise that resolves to an array of extension information objects.
     */
    async list(params = [{
      "configInterface": true,
      "description": true,
      "enabled": true,
      "iconKey": true,
      "name": true,
      "pattern": "",
      "installed": true
    }]) {
      return await this.device.action(ENDPOINTS.extension.list.path, params);
    }
    /**
     * Installs an extension by its ID (if available).
     * @param {string} id - The unique ID of the extension to install.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async install(id) {
      return await this.device.action(ENDPOINTS.extension.install.path, [id]);
    }
    /**
     * Checks if a specific extension is installed.
     * @param {string} id - The unique ID of the extension.
     * @returns {Promise<boolean>} A promise that resolves to true if the extension is installed.
     */
    async isInstalled(id) {
      return await this.device.action(ENDPOINTS.extension.isInstalled.path, [id]);
    }
    /**
     * Checks if a specific extension is currently enabled.
     * @param {string} id - The unique ID of the extension.
     * @returns {Promise<boolean>} A promise that resolves to true if the extension is enabled.
     */
    async isEnabled(id) {
      return await this.device.action(ENDPOINTS.extension.isEnabled.path, [id]);
    }
    /**
     * Enables or disables a specific extension.
     * @param {string} id - The unique ID of the extension.
     * @param {boolean} enabled - True to enable, false to disable.
     * @returns {Promise<boolean>} A promise that resolves to true upon success.
     */
    async setEnabled(id, enabled) {
      return await this.device.action(ENDPOINTS.extension.setEnabled.path, [id, enabled]);
    }
  };

  // src/namespaces/linkgrabber.js
  var Linkgrabber = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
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
      return await this.device.action(ENDPOINTS.linkgrabber.addLinks.path, params);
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
      return await this.device.action(ENDPOINTS.linkgrabber.getPackageCount.path);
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
      return await this.device.action(ENDPOINTS.linkgrabber.help.path, [], "GET");
    }
    // NOTE: Other methods from the original structure (e.g., getChildrenChanged, getDownFolderHistorySelectBase, moveLinks, setVariant, movePackages, addVariantCopy) are implicitly omitted as they were not implemented in the base JS code.
  };

  // src/namespaces/reconnect.js
  var Reconnect = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
    }
    /**
     * Forces JDownloader to execute the configured reconnection method.
     * @returns {Promise<boolean>} A promise that resolves to true if the reconnection was initiated.
     */
    async doReconnect() {
      return await this.device.action(ENDPOINTS.reconnect.doReconnect.path);
    }
  };

  // src/namespaces/system.js
  var System = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
    }
    /**
     * Stops JDownloader (exits the application).
     * @returns {Promise<boolean>} A promise that resolves to true if the operation was initiated successfully.
     */
    async exitJD() {
      return await this.device.action(ENDPOINTS.system.exitJD.path);
    }
    /**
     * Restarts the JDownloader application.
     * @returns {Promise<boolean>} A promise that resolves to true if the operation was initiated successfully.
     */
    async restartJD() {
      return await this.device.action(ENDPOINTS.system.restartJD.path);
    }
    /**
     * Commands the underlying operating system to hibernate (suspend to disk).
     * @returns {Promise<boolean>} A promise that resolves to true if the operation was initiated successfully.
     */
    async hibernateOS() {
      return await this.device.action(ENDPOINTS.system.hibernateOS.path);
    }
    /**
     * Commands the underlying operating system to shutdown.
     * @param {boolean} force - If true, forces the shutdown, bypassing confirmation dialogues.
     * @returns {Promise<boolean>} A promise that resolves to true if the operation was initiated successfully.
     */
    async shutdownOS(force) {
      const params = [force];
      return await this.device.action(ENDPOINTS.system.shutdownOS.path, params);
    }
    /**
     * Commands the underlying operating system to standby (suspend to RAM).
     * @returns {Promise<boolean>} A promise that resolves to true if the operation was initiated successfully.
     */
    async standbyOS() {
      return await this.device.action(ENDPOINTS.system.standbyOS.path);
    }
    /**
     * Retrieves storage information about the file system where JDownloader is running,
     * including free and total space.
     * @returns {Promise<Object>} A promise that resolves to an object containing storage details.
     */
    async getStorageInfo() {
      return await this.device.action(ENDPOINTS.system.getStorageInfos.path);
    }
  };

  // src/namespaces/toolbar.js
  var Toolbar = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
      this.status = null;
    }
    /**
     * Retrieves the current status of the toolbar elements, including speed limit state.
     * @param {Object} [params=null] - Optional query parameters.
     * @returns {Promise<Object>} A promise that resolves to the toolbar status object.
     */
    async getStatus(params = null) {
      return await this.device.action(ENDPOINTS.toolbar.getStatus.path);
    }
    /**
     * Internal method to determine if the download speed limit is currently active.
     * @returns {Promise<number>} A promise that resolves to 1 if the limit is enabled, 0 otherwise.
     */
    async statusDownloadSpeedLimit() {
      this.status = await this.getStatus();
      return this.status["limit"] ? 1 : 0;
    }
    /**
     * Enables the configured download speed limit.
     * @returns {Promise<void>}
     */
    async enableDownloadSpeedLimit() {
      this.limitEnabled = await this.statusDownloadSpeedLimit();
      if (!this.limitEnabled) {
        await this.device.action(ENDPOINTS.toolbar.toggleDownloadSpeedLimit.path);
      }
    }
    /**
     * Disables the configured download speed limit.
     * @returns {Promise<void>}
     */
    async disableDownloadSpeedLimit() {
      this.limitEnabled = await this.statusDownloadSpeedLimit();
      if (this.limitEnabled) {
        await this.device.action(ENDPOINTS.toolbar.toggleDownloadSpeedLimit.path);
      }
    }
  };

  // src/namespaces/jd.js
  var JD = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
    }
    /**
     * Retrieves the current core revision number of the JDownloader client.
     * @returns {Promise<number>} A promise that resolves to the core revision number.
     */
    async getCoreRevision() {
      return await this.device.action(ENDPOINTS.jd.getCoreRevision.path);
    }
  };

  // src/protocol.js
  function adaptParamsForRequest(params, connectionType) {
    if (params === null)
      return null;
    let paramsRequest = [];
    for (const param of params) {
      if (param === null || param === void 0) {
        paramsRequest.push(null);
      } else if (typeof param === "string") {
        paramsRequest.push(param);
      } else if (Array.isArray(param)) {
        paramsRequest.push(adaptParamsForRequest(param, connectionType));
      } else if (typeof param === "object" && connectionType === "remoteapi") {
        paramsRequest.push(param);
      } else if (typeof param === "object") {
        paramsRequest.push(JSON.stringify(param));
      } else if (typeof param === "boolean" || typeof param === "number") {
        paramsRequest.push(JSON.stringify(param));
      } else {
        paramsRequest.push(String(param));
      }
    }
    return paramsRequest;
  }
  function buildDirectApiUrl(ip, port) {
    if (typeof ip !== "string" || ip.trim() === "") {
      throw new TypeError("Invalid direct connection host");
    }
    const portNumber = Number(port);
    if (!Number.isInteger(portNumber) || portNumber < 1 || portNumber > 65535) {
      throw new TypeError("Invalid direct connection port");
    }
    const host = ip.includes(":") && !ip.startsWith("[") ? `[${ip}]` : ip;
    let url;
    try {
      url = new URL(`http://${host}:${portNumber}`);
    } catch (e) {
      throw new TypeError("Invalid direct connection host");
    }
    if (url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
      throw new TypeError("Invalid direct connection host");
    }
    return url.origin;
  }
  function buildRequestBody({ apiVersion, path, params, rid, connectionType }) {
    return JSON.stringify({
      apiVer: apiVersion,
      url: path,
      params: adaptParamsForRequest(params, connectionType),
      rid
    });
  }

  // src/namespaces/update.js
  var Update = class {
    /**
     * @constructor
     * @param {JDDevice} device - The JDDevice instance this controller is bound to.
     */
    constructor(device) {
      this.device = device;
    }
    /**
     * Restarts JDownloader and immediately starts the update process.
     * @returns {Promise<boolean>} A promise that resolves to true if the update was initiated.
     */
    async restartAndUpdate() {
      return await this.device.action(ENDPOINTS.update.restartAndUpdate.path);
    }
    /**
     * Forces JDownloader to run a check for new updates.
     * @returns {Promise<boolean>} A promise that resolves after the check is started.
     */
    async runUpdateCheck() {
      return await this.device.action(ENDPOINTS.update.runUpdateCheck.path);
    }
    /**
     * Checks if updates are currently available after a check has been performed.
     * @returns {Promise<boolean>} A promise that resolves to true if updates are available.
     */
    async isUpdateAvailable() {
      return await this.device.action(ENDPOINTS.update.isUpdateAvailable.path);
    }
    /**
     * Runs an update check and then returns whether an update is available.
     * @returns {Promise<boolean>} A promise that resolves to true if updates are available.
     */
    async updateAvailable() {
      await this.runUpdateCheck();
      return await this.isUpdateAvailable();
    }
  };

  // src/device.js
  var JDDevice = class {
    /**
     * @constructor
     * @param {JDApiClient} jd - The main JDApiClient instance.
     * @param {Object} deviceDict - The raw device information object from the JDApiClient `listdevices` response.
     */
    constructor(jd, deviceDict) {
      this.name = deviceDict["name"];
      this.deviceId = deviceDict["id"];
      this.deviceType = deviceDict["type"];
      this.myJD = jd;
      this.accounts = new Accounts(this);
      this.config = new Config(this);
      this.linkgrabber = new Linkgrabber(this);
      this.captcha = new Captcha(this);
      this.downloads = new Downloads(this);
      this.toolbar = new Toolbar(this);
      this.downloadcontroller = new DownloadController(this);
      this.extensions = new Extension(this);
      this.jd = new JD(this);
      this.dialogs = new Dialog(this);
      this.reconnect = new Reconnect(this);
      this.update = new Update(this);
      this.system = new System(this);
      this._directConnectionInfo = null;
      this._directConnectionEnabled = true;
      this._directConnectionCooldown = 0;
      this._directConnectionConsecutiveFailures = 0;
      this._disposeController = new AbortController();
      this._deviceDisposed = false;
      this._directConnectionReady = this._refreshDirectConnections().catch(() => {
      });
    }
    /**
     * Retrieves the current direct connection details (IP, port) from the MyJDownloader server.
     * This is crucial for attempting local/direct communication instead of routing everything through the MyJDownloader cloud.
     * @private
     * @returns {Promise<void>}
     */
    async _refreshDirectConnections() {
      if (this.myJD.getConnectionType() === "remoteapi") {
        return;
      }
      try {
        const response = await this.myJD.requestApi(
          ENDPOINTS.core.getDirectConnectionInfos.path,
          "POST",
          null,
          this._actionUrl(),
          null,
          { signal: this._disposeController.signal }
        );
        if (response && response["data"] && response["data"]["infos"] && response["data"]["infos"].length !== 0) {
          this._updateDirectConnections(response["data"]["infos"]);
        }
      } catch (e) {
        this.myJD._log?.("warn", "direct connection refresh failed", e);
      }
    }
    /**
     * Updates the internal list of direct connection information, managing cooldown status.
     * @private
     * @param {Object[]} directInfo - New list of direct connection objects.
     * @returns {void}
     */
    _updateDirectConnections(directInfo) {
      let tmp = [];
      if (this._directConnectionInfo === null) {
        for (const conn of directInfo) {
          tmp.push({ "conn": conn, "cooldown": 0 });
        }
        this._directConnectionInfo = tmp;
        return;
      }
      this._directConnectionInfo = this._directConnectionInfo.filter((i) => {
        const exists = directInfo.some((d) => JSON.stringify(d) === JSON.stringify(i["conn"]));
        if (exists) {
          directInfo = directInfo.filter((d) => JSON.stringify(d) !== JSON.stringify(i["conn"]));
          return true;
        }
        return false;
      });
      for (const conn of directInfo) {
        this._directConnectionInfo.push({ "conn": conn, "cooldown": 0 });
      }
    }
    /**
     * Enables attempts to connect directly to the JDownloader client, bypassing the cloud API when possible.
     * @returns {Promise<void>}
     */
    async enableDirectConnection() {
      this._directConnectionEnabled = true;
      await this._refreshDirectConnections();
    }
    /**
     * Disables the direct connection attempts, forcing all communication through the MyJDownloader cloud API.
     * @returns {void}
     */
    disableDirectConnection() {
      this._directConnectionEnabled = false;
      this._directConnectionInfo = null;
    }
    /**
     * Disposes this device handle: aborts any in-flight background refresh
     * and blocks further actions. Idempotent.
     * @returns {void}
     */
    dispose() {
      if (this._deviceDisposed)
        return;
      this._deviceDisposed = true;
      this._disposeController.abort();
      this.disableDirectConnection();
      try {
        this.myJD?._forgetDevice?.(this);
      } catch (e) {
      }
    }
    /**
     * Performs an action (API command) on the JDownloader device. This method handles encryption,
     * action URL generation, and attempts direct connection if enabled before falling back to the cloud.
     * @param {string} path - The specific API endpoint path (e.g., '/linkgrabberv2/queryLinks').
     * @param {any[]} [params] - Array of parameters for the API command.
     * @param {string} [httpAction='POST'] - The HTTP method to use (usually 'POST' for device actions).
     * @returns {Promise<Object>} A promise that resolves to the 'data' part of the decrypted API response.
     * @throws {MYJDConnectionException|MYJDApiException}
     */
    async action(path, params = [], httpAction = "POST") {
      if (this._deviceDisposed) {
        throw new MYJDConnectionException("Device disposed\n");
      }
      await this._directConnectionReady;
      let actionUrl = null;
      if (this.myJD.getConnectionType() !== "remoteapi") {
        actionUrl = this._actionUrl();
      }
      const now = Date.now() / 1e3;
      if (!this._directConnectionEnabled || this._directConnectionInfo === null || now < this._directConnectionCooldown) {
        const response = await this.myJD.requestApi(path, httpAction, params, actionUrl);
        if (response === null) {
          throw new MYJDConnectionException("No connection established\n");
        } else {
          if (this._directConnectionEnabled && Date.now() / 1e3 >= this._directConnectionCooldown) {
            await this._refreshDirectConnections();
          }
          return response["data"];
        }
      } else {
        for (let i = 0; i < this._directConnectionInfo.length; i++) {
          const conn = this._directConnectionInfo[i];
          if (Date.now() / 1e3 > conn["cooldown"]) {
            const connection = conn["conn"];
            let api;
            try {
              api = buildDirectApiUrl(connection["ip"], connection["port"]);
            } catch (e) {
              conn["cooldown"] = Date.now() / 1e3 + 60;
              continue;
            }
            let response2 = null;
            try {
              response2 = await this.myJD.requestApi(path, httpAction, params, actionUrl, api);
            } catch (e) {
              if (!(e instanceof MYJDConnectionException))
                throw e;
            }
            if (response2 !== null) {
              this._directConnectionInfo.splice(i, 1);
              this._directConnectionInfo.unshift(conn);
              this._directConnectionConsecutiveFailures = 0;
              return response2["data"];
            } else {
              conn["cooldown"] = Date.now() / 1e3 + 60;
            }
          }
        }
        this._directConnectionConsecutiveFailures += 1;
        this._directConnectionCooldown = Date.now() / 1e3 + 60 * this._directConnectionConsecutiveFailures;
        const response = await this.myJD.requestApi(path, httpAction, params, actionUrl);
        if (response === null) {
          throw new MYJDConnectionException("No connection established\n");
        }
        await this._refreshDirectConnections();
        return response["data"];
      }
    }
    /**
     * Creates the unique action URL path required for sending encrypted commands to the device
     * via the MyJDownloader cloud endpoint.
     * @private
     * @returns {string} The formatted action URL part: '/t_<sessionToken>_<deviceId>'.
     */
    _actionUrl() {
      return "/t_" + this.myJD.getSessionToken() + "_" + this.deviceId;
    }
  };

  // src/crypto.js
  var ENC = new TextEncoder();
  var DEC = new TextDecoder();
  function bufferToHex(buffer) {
    return [...new Uint8Array(buffer)].map((x) => x.toString(16).padStart(2, "0")).join("");
  }
  function hexToBuffer(hex) {
    if (typeof hex !== "string" || !/^(?:[0-9a-fA-F]{2})*$/.test(hex)) {
      throw new MYJDDecodeException("Invalid hexadecimal string");
    }
    const bytes = new Uint8Array(hex.length / 2);
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
    }
    return bytes.buffer;
  }
  function base64ToBuffer(base64) {
    const binString = atob(base64);
    const bytes = new Uint8Array(binString.length);
    for (let i = 0; i < binString.length; i++) {
      bytes[i] = binString.charCodeAt(i);
    }
    return bytes.buffer;
  }
  function bufferToBase64(buffer) {
    let binary = "";
    const bytes = new Uint8Array(buffer);
    const chunkSize = 32768;
    for (let i = 0; i < bytes.byteLength; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }
  function concatBuffers(...buffers) {
    const totalLen = buffers.reduce((acc, b) => acc + (b.byteLength || b.length), 0);
    const tmp = new Uint8Array(totalLen);
    let offset = 0;
    for (const b of buffers) {
      const u8 = b instanceof Uint8Array ? b : new Uint8Array(b);
      tmp.set(u8, offset);
      offset += u8.length;
    }
    return tmp;
  }
  function splitToken(secretTokenBuffer) {
    const secretToken = new Uint8Array(secretTokenBuffer);
    const half = Math.floor(secretToken.length / 2);
    return { initVector: secretToken.slice(0, half), keyRaw: secretToken.slice(half) };
  }
  function sha256Digest(data, cryptoImpl) {
    return cryptoImpl.subtle.digest("SHA-256", data);
  }
  async function hmacSha256Hex(keyBuffer, data, cryptoImpl) {
    const key = await cryptoImpl.subtle.importKey("raw", keyBuffer, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const signature = await cryptoImpl.subtle.sign("HMAC", key, ENC.encode(data));
    return bufferToHex(signature);
  }
  async function aesEncrypt(secretTokenBuffer, dataStr, cryptoImpl) {
    const { initVector, keyRaw } = splitToken(secretTokenBuffer);
    const key = await cryptoImpl.subtle.importKey("raw", keyRaw, { name: "AES-CBC" }, false, ["encrypt"]);
    const encryptedBuffer = await cryptoImpl.subtle.encrypt({ name: "AES-CBC", iv: initVector }, key, ENC.encode(dataStr));
    return bufferToBase64(encryptedBuffer);
  }
  async function aesDecrypt(secretTokenBuffer, dataBase64, cryptoImpl) {
    const { initVector, keyRaw } = splitToken(secretTokenBuffer);
    const key = await cryptoImpl.subtle.importKey("raw", keyRaw, { name: "AES-CBC" }, false, ["decrypt"]);
    const decryptedBuffer = await cryptoImpl.subtle.decrypt({ name: "AES-CBC", iv: initVector }, key, base64ToBuffer(dataBase64));
    return DEC.decode(decryptedBuffer);
  }

  // src/transport.js
  var RequestQueue = class {
    constructor() {
      this.tail = Promise.resolve();
    }
    /**
     * Enqueues a callback after all previously enqueued ones settled.
     * @param {Function} fn - Callback to run exclusively.
     * @returns {Promise<any>} Result of the callback.
     */
    run(fn) {
      const result = this.tail.then(fn, fn);
      this.tail = result.catch(() => {
      });
      return result;
    }
  };
  async function fetchWithTimeout(fetchImpl, url, options = {}, timeoutMs = void 0, signal = void 0) {
    const signals = [];
    if (signal)
      signals.push(signal);
    let timer = null;
    if (timeoutMs !== void 0 && timeoutMs !== null) {
      if (typeof AbortSignal.timeout === "function") {
        signals.push(AbortSignal.timeout(timeoutMs));
      } else {
        const timeoutController = new AbortController();
        timer = setTimeout(() => timeoutController.abort(new Error("Request timed out")), timeoutMs);
        timer.unref?.();
        signals.push(timeoutController.signal);
      }
    }
    let effectiveSignal;
    if (signals.length === 0) {
      effectiveSignal = void 0;
    } else if (signals.length === 1) {
      effectiveSignal = signals[0];
    } else if (typeof AbortSignal.any === "function") {
      effectiveSignal = AbortSignal.any(signals);
    } else {
      const combined = new AbortController();
      for (const source of signals) {
        if (source.aborted) {
          combined.abort(source.reason);
        } else {
          source.addEventListener("abort", () => combined.abort(source.reason), { once: true });
        }
      }
      effectiveSignal = combined.signal;
    }
    try {
      const res = await fetchImpl(url, { ...options, signal: effectiveSignal });
      return { status: res.status, text: await res.text() };
    } finally {
      if (timer !== null)
        clearTimeout(timer);
    }
  }

  // src/client.js
  var JDApiClient = class {
    /**
     * @constructor
     * @param {Object} [options] - Optional injected dependencies and configuration.
     * @param {Function} [options.fetch] - Fetch implementation (defaults to the global fetch).
     * @param {Crypto} [options.crypto] - WebCrypto implementation (defaults to the global crypto).
     * @param {string} [options.baseUrl] - Cloud API base URL.
     * @param {number} [options.timeoutMs] - Per-request timeout in milliseconds.
     * @param {string} [options.appKey] - Application key.
     * @param {Object} [options.logger] - Logger with optional debug/warn/error methods.
     * @param {Function} [options.onSessionExpired] - Hook invoked on SESSION/TOKEN_INVALID api errors.
     */
    constructor(options = {}) {
      this._fetchImpl = options.fetch ?? ((url, opts) => globalThis.fetch(url, opts));
      this._cryptoImpl = "crypto" in options ? options.crypto : globalThis.crypto;
      this._logger = options.logger ?? null;
      this._onSessionExpired = options.onSessionExpired ?? null;
      this._deviceInstances = /* @__PURE__ */ new Set();
      this._deviceCache = /* @__PURE__ */ new Map();
      this._disposed = false;
      this._requestId = Date.now();
      this._baseUrl = (() => {
        const raw = options.baseUrl ?? "https://api.jdownloader.org";
        let parsed;
        try {
          parsed = new URL(raw);
        } catch (e) {
          throw new TypeError("Invalid baseUrl");
        }
        if (parsed.protocol !== "https:") {
          throw new TypeError("baseUrl must use https");
        }
        return parsed.href.replace(/\/+$/, "");
      })();
      this._apiUrl = this._baseUrl;
      this._appKey = options.appKey ?? "http://git.io/vmcsk";
      this._contentType = "application/aesjson-jd; charset=utf-8";
      this._apiVersion = 1;
      this._devices = null;
      for (const secretField of ["_loginSecret", "_deviceSecret", "_sessionToken", "_regainToken", "_serverEncryptionToken", "_deviceEncryptionToken"]) {
        Object.defineProperty(this, secretField, { value: null, writable: true, configurable: true, enumerable: false });
      }
      this._connected = false;
      this._timeout = options.timeoutMs ?? 3e3;
      this._connectionType = "myjd";
      this._requestQueue = new RequestQueue();
    }
    /**
     * Retrieves the current session token.
     * @returns {string | null} The active session token.
     */
    getSessionToken() {
      return this._sessionToken;
    }
    /**
     * Checks if a connection (cloud or direct) is currently established.
     * @returns {boolean} True if connected, false otherwise.
     */
    isConnected() {
      return this._connected;
    }
    /**
     * Sets a custom application key for API requests.
     * @param {string} appKey - The new application key.
     * @returns {void}
     */
    setAppKey(appKey) {
      this._appKey = appKey;
    }
    /**
     * Logs through the optional injected logger; logger failures are ignored.
     * @private
     * @param {string} level - Logger method name (debug/warn/error).
     * @param {...any} args - Log arguments.
     * @returns {void}
     */
    _log(level, ...args) {
      try {
        this._logger?.[level]?.(...args);
      } catch (e) {
      }
    }
    /**
     * Resets the endpoint configuration to the cloud (myjd) defaults.
     * @private
     * @returns {void}
     */
    _resetCloudEndpoint() {
      this._connectionType = "myjd";
      this._apiUrl = this._baseUrl;
      this._contentType = "application/aesjson-jd; charset=utf-8";
    }
    /**
     * Clears all session-specific in-memory state.
     * @private
     * @returns {void}
     */
    _clearSessionState() {
      this._loginSecret = null;
      this._deviceSecret = null;
      this._sessionToken = null;
      this._regainToken = null;
      this._serverEncryptionToken = null;
      this._deviceEncryptionToken = null;
      this._devices = null;
      this._connected = false;
    }
    /**
     * Creates a cryptographic secret (key) used for authentication and token generation.
     * This uses SHA-256 hash of the concatenated lowercased email, password, and domain string.
     * @private
     * @param {string} email - The user's email.
     * @param {string} password - The user's password.
     * @param {string} domain - The domain ('server' for login secret, 'device' for device secret).
     * @returns {Promise<ArrayBuffer>} A promise that resolves to the 32-byte SHA-256 hash buffer.
     */
    async _secretCreate(email, password, domain) {
      if (!this._cryptoImpl?.subtle) {
        throw new MYJDConnectionException("crypto.subtle is unavailable; a secure context (HTTPS or localhost) is required");
      }
      const data = ENC.encode(email.toLowerCase() + password + domain.toLowerCase());
      return await sha256Digest(data, this._cryptoImpl);
    }
    /**
     * Computes server/device encryption tokens for a session token without mutating state.
     * @private
     * @param {string} sessionToken - Session token (hex).
     * @param {ArrayBuffer|null} previousServerToken - Previous server token, or null for the first token.
     * @returns {Promise<{serverEncryptionToken: ArrayBuffer, deviceEncryptionToken: ArrayBuffer}>}
     */
    async _computeEncryptionTokens(sessionToken, previousServerToken) {
      const sessionTokenBuffer = hexToBuffer(sessionToken);
      const oldToken = previousServerToken ?? this._loginSecret;
      const serverEncryptionToken = await sha256Digest(concatBuffers(oldToken, sessionTokenBuffer), this._cryptoImpl);
      const deviceEncryptionToken = await sha256Digest(concatBuffers(this._deviceSecret, sessionTokenBuffer), this._cryptoImpl);
      return { serverEncryptionToken, deviceEncryptionToken };
    }
    /**
     * Replaces the stored encryption tokens using the current session token.
     * @private
     * @returns {Promise<void>}
     */
    async _updateEncryptionTokens() {
      if (this._connectionType === "remoteapi")
        return;
      const tokens = await this._computeEncryptionTokens(this._sessionToken, this._serverEncryptionToken);
      this._serverEncryptionToken = tokens.serverEncryptionToken;
      this._deviceEncryptionToken = tokens.deviceEncryptionToken;
    }
    /**
     * Generates the HMAC-SHA256 signature required for GET requests to the MyJDownloader cloud API.
     * @private
     * @param {ArrayBuffer} keyBuffer - The encryption key (login or server encryption token).
     * @param {string} data - The raw URL query string (without the signature part).
     * @returns {Promise<string>} A promise that resolves to the hexadecimal representation of the signature.
     */
    async _signatureCreate(keyBuffer, data) {
      return await hmacSha256Hex(keyBuffer, data, this._cryptoImpl);
    }
    /**
     * Decrypts AES-CBC encrypted data received from the API using a specific secret token.
     * The first half of the secret token is used as the Initialization Vector (IV).
     * @private
     * @param {ArrayBuffer} secretTokenBuffer - The 32-byte token (server or device encryption token).
     * @param {string} dataBase64 - The Base64 encoded, encrypted payload.
     * @returns {Promise<string>} A promise that resolves to the decrypted JSON string.
     */
    async _decrypt(secretTokenBuffer, dataBase64) {
      if (this._connectionType === "remoteapi") {
        return dataBase64;
      }
      return await aesDecrypt(secretTokenBuffer, dataBase64, this._cryptoImpl);
    }
    /**
     * Encrypts a JSON payload using AES-CBC encryption and a specific secret token.
     * @private
     * @param {ArrayBuffer} secretTokenBuffer - The 32-byte token (usually the device encryption token).
     * @param {string} dataStr - The raw JSON string to encrypt.
     * @returns {Promise<string>} A promise that resolves to the Base64 encoded, encrypted payload.
     */
    async _encrypt(secretTokenBuffer, dataStr) {
      if (this._connectionType === "remoteapi") {
        return dataStr;
      }
      return await aesEncrypt(secretTokenBuffer, dataStr, this._cryptoImpl);
    }
    /**
     * Updates the request ID (rid) to the current timestamp. This ID is used for tracking requests
     * and preventing replay attacks.
     * @returns {void}
     */
    updateRequestId() {
      this._requestId = Date.now();
    }
    /**
     * Establishes a connection to the MyJDownloader cloud API using email and password.
     * This performs key derivation and fetches the initial session and regain tokens.
     * @param {string} email - The MyJDownloader account email.
     * @param {string} password - The MyJDownloader account password.
     * @returns {Promise<Object>} A promise that resolves to the initial connection response, containing tokens.
     * @throws {MYJDConnectionException|MYJDApiException}
     */
    async connect(email, password) {
      this.updateRequestId();
      this._loginSecret = null;
      this._deviceSecret = null;
      this._sessionToken = null;
      this._regainToken = null;
      this._serverEncryptionToken = null;
      this._deviceEncryptionToken = null;
      this._devices = null;
      this._connected = false;
      this._disposed = false;
      this._resetCloudEndpoint();
      this._loginSecret = await this._secretCreate(email, password, "server");
      this._deviceSecret = await this._secretCreate(email, password, "device");
      const response = await this.requestApi(ENDPOINTS.core.connect.path, "GET", [
        ["email", email],
        ["appkey", this._appKey]
      ]);
      if (!response || typeof response !== "object") {
        throw new MYJDConnectionException("No connection established\n");
      }
      const tokens = await this._computeEncryptionTokens(response["sessiontoken"], null);
      this._sessionToken = response["sessiontoken"];
      this._regainToken = response["regaintoken"];
      this._serverEncryptionToken = tokens.serverEncryptionToken;
      this._deviceEncryptionToken = tokens.deviceEncryptionToken;
      this._connected = true;
      this.updateRequestId();
      await this.updateDevices();
      return response;
    }
    /**
     * Establishes a cloud (My.JDownloader) session, resetting endpoint state first.
     * @param {string} email - The MyJDownloader account email.
     * @param {string} password - The MyJDownloader account password.
     * @returns {Promise<Object>} The initial connection response.
     */
    async connectCloud(email, password) {
      return await this.connect(email, password);
    }
    /**
     * Establishes a direct connection, resetting endpoint state first.
     * @param {string} ip - The IP address of the JDownloader client.
     * @param {number} [port=3128] - The port of the JDownloader client's API.
     * @param {number} [timeout=3000] - The connection timeout in milliseconds.
     * @returns {Promise<Object>} The ping response.
     */
    async connectDirect(ip, port = 3128, timeout = 3e3) {
      return await this.directConnect(ip, port, timeout);
    }
    /**
     * Establishes a direct connection to a JDownloader client via its IP and optional port.
     * This bypasses the MyJDownloader cloud entirely. WARNING: the deprecated
     * RemoteAPI used here is plaintext HTTP and unauthenticated — only use it
     * on a trusted local network, never expose it to untrusted networks.
     * @param {string} ip - The IP address of the JDownloader client.
     * @param {number} [port=3128] - The port of the JDownloader client's API.
     * @param {number} [timeout=3000] - The connection timeout in milliseconds.
     * @returns {Promise<Object>} A promise that resolves to the API response object (usually { message: 'pong' }).
     * @throws {TypeError} On invalid ip/port (before any network activity).
     * @throws {MYJDConnectionException|MYJDApiException}
     */
    async directConnect(ip, port = 3128, timeout = 3e3) {
      const apiUrl = buildDirectApiUrl(ip, port);
      this.updateRequestId();
      this._loginSecret = null;
      this._deviceSecret = null;
      this._sessionToken = null;
      this._regainToken = null;
      this._serverEncryptionToken = null;
      this._deviceEncryptionToken = null;
      this._devices = [{
        "name": ip,
        "id": "direct",
        "type": "jd"
      }];
      this._connectionType = "remoteapi";
      this._apiUrl = apiUrl;
      this._contentType = "application/json; charset=utf-8";
      this._timeout = timeout;
      this._disposed = false;
      this._connected = true;
      let response;
      try {
        const respFull = await this.requestApi(ENDPOINTS.core.ping.path, "GET", []);
        if (!respFull || typeof respFull !== "object") {
          throw new MYJDConnectionException("No connection established\n");
        }
        response = respFull["data"];
      } catch (e) {
        this._connected = false;
        throw e;
      }
      this._connected = !!response;
      this.updateRequestId();
      return response;
    }
    /**
     * Reconnects to the MyJDownloader cloud API using the regain token to refresh the session.
     * @returns {Promise<Object>} A promise that resolves to the new session details.
     * @throws {MYJDConnectionException|MYJDApiException}
     */
    async reconnect() {
      if (this._connectionType === "remoteapi")
        return true;
      const response = await this.requestApi(ENDPOINTS.core.reconnect.path, "GET", [
        ["sessiontoken", this._sessionToken],
        ["regaintoken", this._regainToken]
      ]);
      if (!response || typeof response !== "object") {
        throw new MYJDConnectionException("No connection established\n");
      }
      const tokens = await this._computeEncryptionTokens(response["sessiontoken"], this._serverEncryptionToken);
      this.updateRequestId();
      this._sessionToken = response["sessiontoken"];
      this._regainToken = response["regaintoken"];
      this._serverEncryptionToken = tokens.serverEncryptionToken;
      this._deviceEncryptionToken = tokens.deviceEncryptionToken;
      return response;
    }
    /**
     * Exports the current cloud session as a plain JSON-serializable object so an
     * application can resume it later (e.g. after a page reload) without the password.
     * The library writes nothing to storage; persisting the returned object and
     * protecting it is the application's responsibility. Treat the exported object
     * like a refresh-token credential: it contains server-issued tokens, a derived
     * signing key, and the password-derived device secret needed to rotate device
     * tokens on reconnect. It never contains the password, email or login secret.
     * @returns {{version: number, sessionToken: string, regainToken: string, serverEncryptionToken: string, deviceSecret: string}} Session export object.
     * @throws {MYJDConnectionException} If no established cloud session exists.
     */
    exportSession() {
      if (this._connectionType !== "myjd" || !this._connected || !this._sessionToken || !this._regainToken || !this._serverEncryptionToken || !this._deviceSecret) {
        throw new MYJDConnectionException("No established cloud session to export\n");
      }
      return {
        version: 1,
        sessionToken: this._sessionToken,
        regainToken: this._regainToken,
        serverEncryptionToken: bufferToHex(this._serverEncryptionToken),
        deviceSecret: bufferToHex(this._deviceSecret)
      };
    }
    /**
     * Restores a session previously produced by exportSession() without the password,
     * by validating it through reconnect() (which rotates all session tokens).
     * On any failure the client is left disconnected with all session state cleared.
     * @param {Object} data - Exported session object.
     * @returns {Promise<Object>} Reconnect response with the rotated session tokens.
     * @throws {TypeError} On malformed data or unsupported version (before any network activity).
     * @throws {MYJDDecodeException} On malformed hex fields or undecryptable responses.
     * @throws {MYJDSessionException|MYJDTokenInvalidException} If the session expired or was disconnected.
     * @throws {MYJDConnectionException} On network failure.
     */
    async restoreSession(data) {
      this._clearSessionState();
      this._resetCloudEndpoint();
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw new TypeError("Invalid session data: expected an object");
      }
      if (data.version !== 1) {
        throw new TypeError(`Unsupported session version: ${data.version}`);
      }
      for (const field of ["sessionToken", "regainToken", "serverEncryptionToken", "deviceSecret"]) {
        if (typeof data[field] !== "string" || data[field] === "") {
          throw new TypeError(`Invalid session data: missing ${field}`);
        }
      }
      const serverEncryptionToken = hexToBuffer(data.serverEncryptionToken);
      const deviceSecret = hexToBuffer(data.deviceSecret);
      hexToBuffer(data.sessionToken);
      if (serverEncryptionToken.byteLength !== 32 || deviceSecret.byteLength !== 32) {
        throw new MYJDDecodeException("Invalid session data: encryption tokens must be 32 bytes");
      }
      this._disposed = false;
      this._sessionToken = data.sessionToken;
      this._regainToken = data.regainToken;
      this._serverEncryptionToken = serverEncryptionToken;
      this._deviceSecret = deviceSecret;
      this._connected = true;
      let response;
      try {
        response = await this.reconnect();
      } catch (e) {
        this._clearSessionState();
        this._resetCloudEndpoint();
        throw e;
      }
      this._connected = true;
      await this.updateDevices();
      return response;
    }
    /**
     * Disconnects from the MyJDownloader API, invalidating the current session.
     * @returns {Promise<Object | boolean>} A promise that resolves to the API response object or true if using direct connection.
     */
    async disconnect() {
      let response;
      if (this._connectionType === "remoteapi") {
        response = true;
      } else {
        response = await this.requestApi(ENDPOINTS.core.disconnect.path, "GET", [
          ["sessiontoken", this._sessionToken]
        ]);
      }
      this.updateRequestId();
      this._loginSecret = null;
      this._deviceSecret = null;
      this._sessionToken = null;
      this._regainToken = null;
      this._serverEncryptionToken = null;
      this._deviceEncryptionToken = null;
      this._devices = null;
      this._connected = false;
      return response;
    }
    /**
     * Disposes the client: disconnects, disposes all created device handles,
     * and blocks further requests. Idempotent; connect() re-enables the client.
     * @returns {Promise<void>}
     */
    async dispose() {
      if (this._disposed)
        return;
      try {
        await this.disconnect();
      } catch (e) {
        this._log("warn", "disconnect during dispose failed", e);
      }
      this._disposed = true;
      for (const device of [...this._deviceInstances]) {
        device.dispose();
      }
      this._deviceInstances.clear();
      this._deviceCache.clear();
    }
    /**
     * Fetches the current list of JDownloader devices connected to the account.
     * @returns {Promise<void>}
     * @throws {MYJDConnectionException|MYJDApiException}
     */
    async updateDevices() {
      if (this._connectionType === "remoteapi")
        return;
      const response = await this.requestApi(ENDPOINTS.core.listdevices.path, "GET", [
        ["sessiontoken", this._sessionToken]
      ]);
      if (!response || typeof response !== "object") {
        throw new MYJDConnectionException("No connection established\n");
      }
      this.updateRequestId();
      this._devices = response["list"];
    }
    /**
     * Returns the cached list of connected JDownloader devices.
     * @returns {Object[] | null} An array of device objects (name, id, type) or null if not fetched.
     */
    listDevices() {
      return this._devices;
    }
    /**
     * Creates and tracks a JDDevice handle so dispose() can clean it up.
     * @private
     * @param {Object} deviceDict - Raw device info.
     * @returns {JDDevice} The tracked device handle.
     */
    _makeDevice(deviceDict) {
      const deviceId = deviceDict?.["id"];
      if (deviceId !== void 0 && deviceId !== null) {
        const cached = this._deviceCache.get(deviceId);
        if (cached && !cached._deviceDisposed) {
          return cached;
        }
        this._deviceCache.delete(deviceId);
      }
      const device = new JDDevice(this, deviceDict);
      this._deviceInstances.add(device);
      if (deviceId !== void 0 && deviceId !== null) {
        this._deviceCache.set(deviceId, device);
      }
      return device;
    }
    /**
     * Forgets a disposed device handle so it can be garbage collected and recreated.
     * @private
     * @param {JDDevice} device - The disposed handle.
     * @returns {void}
     */
    _forgetDevice(device) {
      this._deviceInstances.delete(device);
      if (device.deviceId !== void 0 && device.deviceId !== null) {
        this._deviceCache.delete(device.deviceId);
      }
    }
    /**
     * Retrieves a JDDevice instance, either by name, ID, or the first available device.
     * @param {string} [deviceName=null] - The name of the device to retrieve.
     * @param {string} [deviceId=null] - The ID of the device to retrieve.
     * @returns {JDDevice} An instance of the JDDevice class for the specified device.
     * @throws {MYJDConnectionException} If not connected.
     * @throws {MYJDDeviceNotFoundException} If the specified device is not found.
     */
    getDevice(deviceName = null, deviceId = null) {
      if (!this.isConnected()) {
        throw new MYJDConnectionException("No connection established\n");
      }
      if (deviceId !== null) {
        for (const device of this._devices) {
          if (device["id"] === deviceId)
            return this._makeDevice(device);
        }
      } else if (deviceName !== null) {
        for (const device of this._devices) {
          if (device["name"] === deviceName)
            return this._makeDevice(device);
        }
      } else if (this._devices.length > 0) {
        return this._makeDevice(this._devices[0]);
      }
      throw new MYJDDeviceNotFoundException("Device not found\n");
    }
    /**
     * Executes a raw API request, handling the cryptographic signing, encryption, and decryption required by MyJDownloader.
     * @param {string} path - The API endpoint path (e.g., '/my/connect', '/downloadsV2/queryLinks').
     * @param {string} [httpMethod='GET'] - 'GET' for core MyJD calls, 'POST' for device-specific actions.
     * @param {any[] | null} [params=null] - URL parameters for GET, or request parameters for POST.
     * @param {string | null} [action=null] - The action URL fragment for device-specific POST calls (e.g., '/t_<token>_<id>').
     * @param {string | null} [api=null] - Overrides the base API URL (used for direct connections).
     * @returns {Promise<Object | null>} A promise that resolves to the decrypted and parsed JSON response object.
     * @throws {MYJDConnectionException} On network failure or if not connected.
     * @throws {MYJDDecodeException} If the response cannot be decrypted or parsed.
     * @throws {MYJDApiException} For API-specific errors (e.g., Auth Failed, Bad Parameters).
     */
    async requestApi(path, httpMethod = "GET", params = null, action = null, api = null, requestOptions = {}) {
      try {
        return await this._requestQueue.run(() => this._requestApiInternal(path, httpMethod, params, action, api, requestOptions));
      } catch (e) {
        if (this._onSessionExpired && (e instanceof MYJDSessionException || e instanceof MYJDTokenInvalidException)) {
          try {
            await this._onSessionExpired(e);
          } catch (hookError) {
            this._log("warn", "onSessionExpired hook failed", hookError);
          }
        }
        throw e;
      }
    }
    async _requestApiInternal(path, httpMethod = "GET", params = null, action = null, api = null, requestOptions = {}) {
      if (!api)
        api = this._apiUrl;
      let data = null;
      if (this._disposed) {
        throw new MYJDConnectionException("Client disposed\n");
      }
      if (!this.isConnected() && path !== ENDPOINTS.core.connect.path) {
        throw new MYJDConnectionException("No connection established\n");
      }
      let encryptedResponse;
      let finalUrl;
      if (httpMethod === "GET") {
        let query = path + "?";
        if (params !== null) {
          for (const param of params) {
            if (param[0] !== "encryptedLoginSecret") {
              query += `${param[0]}=${encodeURIComponent(param[1])}&`;
            } else {
              query += `&${param[0]}=${param[1]}&`;
            }
          }
        }
        query += "rid=" + this._requestId;
        if (this._connectionType === "myjd") {
          let qList = [path + "?"];
          if (params) {
            for (const p of params) {
              if (p[0] !== "encryptedLoginSecret")
                qList.push(`${p[0]}=${encodeURIComponent(p[1])}`);
              else
                qList.push(`&${p[0]}=${p[1]}`);
            }
          }
          qList.push("rid=" + this._requestId);
          let sigData = qList[0] + qList.slice(1).join("&");
          let signature;
          if (this._serverEncryptionToken === null) {
            signature = await this._signatureCreate(this._loginSecret, sigData);
          } else {
            signature = await this._signatureCreate(this._serverEncryptionToken, sigData);
          }
          query = sigData + "&signature=" + signature;
        } else {
          let qList = [path + "?"];
          if (params) {
            for (const p of params) {
              if (p[0] !== "encryptedLoginSecret")
                qList.push(`${p[0]}=${encodeURIComponent(p[1])}`);
              else
                qList.push(`&${p[0]}=${p[1]}`);
            }
          }
          qList.push("rid=" + this._requestId);
          query = qList[0] + qList.slice(1).join("&");
        }
        finalUrl = api + query;
        try {
          encryptedResponse = await fetchWithTimeout(this._fetchImpl, finalUrl, { method: "GET" }, requestOptions.timeoutMs ?? this._timeout, requestOptions.signal);
        } catch (e) {
          this._log("warn", "GET request failed", path, e);
          throw new MYJDConnectionException("No connection established\n");
        }
      } else {
        data = buildRequestBody({
          apiVersion: this._apiVersion,
          path,
          params,
          rid: this._requestId,
          connectionType: this._connectionType
        });
        const encryptedData = await this._encrypt(this._deviceEncryptionToken, data);
        let requestUrl;
        if (action !== null) {
          requestUrl = api + action + path;
        } else {
          requestUrl = api + path;
        }
        try {
          encryptedResponse = await fetchWithTimeout(this._fetchImpl, requestUrl, {
            method: "POST",
            headers: { "Content-Type": this._contentType },
            body: encryptedData
          }, requestOptions.timeoutMs ?? this._timeout, requestOptions.signal);
        } catch (e) {
          this._log("warn", "POST request failed", path, e);
          return null;
        }
      }
      if (encryptedResponse.status !== 200) {
        let errorMsg;
        try {
          errorMsg = JSON.parse(encryptedResponse.text);
        } catch (e) {
          try {
            const decrypted = await this._decrypt(this._deviceEncryptionToken, encryptedResponse.text);
            errorMsg = JSON.parse(decrypted);
          } catch (e2) {
            throw new MYJDDecodeException(`Failed to decode response: ${encryptedResponse.text}`);
          }
        }
        let msg = `
	SOURCE: ${errorMsg["src"]}
	TYPE: ${errorMsg["type"]}
------
REQUEST_URL: ${api}${path}
`;
        const apiException = MYJDApiException.getException(errorMsg["src"], errorMsg["type"], msg);
        throw apiException;
      }
      let response;
      try {
        if (action === null) {
          if (!this._serverEncryptionToken) {
            response = await this._decrypt(this._loginSecret, encryptedResponse.text);
          } else {
            response = await this._decrypt(this._serverEncryptionToken, encryptedResponse.text);
          }
        } else {
          response = await this._decrypt(this._deviceEncryptionToken, encryptedResponse.text);
        }
      } catch (e) {
        throw new MYJDDecodeException(`Failed to decrypt response: ${e.message}`);
      }
      let jsondata;
      try {
        jsondata = JSON.parse(response);
      } catch (e) {
        jsondata = response;
      }
      if (jsondata && typeof jsondata === "object" && "rid" in jsondata) {
        if (jsondata["rid"] !== this._requestId) {
          this.updateRequestId();
          return null;
        }
      }
      this.updateRequestId();
      return jsondata;
    }
    /**
     * Gets the current connection type being used ('myjd' for cloud, 'remoteapi' for direct).
     * @returns {('myjd' | 'remoteapi')} The connection type.
     */
    getConnectionType() {
      return this._connectionType;
    }
    /**
     * Internal utility method to prepare parameters for transmission in a POST request.
     * This handles converting complex objects (dicts/arrays) to JSON strings as required by the API.
     * @private
     * @param {any[] | null} params - The raw list of parameters.
     * @returns {any[] | null} The adapted list of parameters ready for the API request object.
     */
    _adaptParamsForRequest(params) {
      return adaptParamsForRequest(params, this._connectionType);
    }
  };

  // src/facade.js
  function safeLoad(sessionStore) {
    try {
      return sessionStore?.load() ?? null;
    } catch (e) {
      return null;
    }
  }
  function createClient(options = {}) {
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
        sessionStore?.save({ ...safeLoad(sessionStore) ?? {}, email });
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
      getDevice(deviceName = void 0, deviceId = void 0) {
        const remembered = safeLoad(sessionStore);
        let device;
        if (deviceName !== void 0 || deviceId !== void 0) {
          device = api.getDevice(deviceName ?? null, deviceId ?? null);
        } else {
          const candidates = [];
          if (remembered?.deviceId)
            candidates.push([null, remembered.deviceId]);
          if (remembered?.deviceName)
            candidates.push([remembered.deviceName, null]);
          candidates.push([null, null]);
          for (const [name, id] of candidates) {
            try {
              device = api.getDevice(name, id);
              break;
            } catch (e) {
              if (!(e instanceof MYJDDeviceNotFoundException))
                throw e;
            }
          }
          if (!device) {
            throw new MYJDDeviceNotFoundException("Device not found\n");
          }
        }
        if (sessionStore) {
          sessionStore.save({ ...remembered ?? {}, deviceId: device.deviceId, deviceName: device.name });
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

  // src/session-store.js
  function createSessionStore(storage, key = "jdapi-session") {
    return {
      save(value) {
        try {
          storage?.setItem(key, JSON.stringify(value));
        } catch (e) {
        }
      },
      load() {
        try {
          const raw = storage?.getItem(key);
          return raw ? JSON.parse(raw) : null;
        } catch (e) {
          return null;
        }
      },
      clear() {
        try {
          storage?.removeItem(key);
        } catch (e) {
        }
      }
    };
  }
  function createBrowserSessionStore(key = "jdapi-session") {
    const storage = typeof globalThis !== "undefined" ? globalThis.localStorage ?? null : null;
    return createSessionStore(storage, key);
  }
  return __toCommonJS(browser_exports);
})();
//# sourceMappingURL=jdapi.global.js.map
