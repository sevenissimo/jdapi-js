/**
 * Declarative endpoint table: single source of truth for every wire path.
 * Namespace controllers reference these entries instead of hard-coding
 * path fragments. Keys mirror the Python reference library. (HTTP methods
 * are kept at the call sites via JDDevice.action's httpAction argument.)
 */
export const ENDPOINTS = {
    'accounts': {
        'addAccount': {
            'path': '/accountsV2/addAccount',
        },
        'addBasicAuth': {
            'path': '/accountsV2/addBasicAuth',
        },
        'disableAccounts': {
            'path': '/accountsV2/disableAccounts',
        },
        'enableAccounts': {
            'path': '/accountsV2/enableAccounts',
        },
        'getPremiumHosterUrl': {
            'path': '/accountsV2/getPremiumHosterUrl',
        },
        'listAccounts': {
            'path': '/accountsV2/listAccounts',
        },
        'listBasicAuth': {
            'path': '/accountsV2/listBasicAuth',
        },
        'listPremiumHoster': {
            'path': '/accountsV2/listPremiumHoster',
        },
        'listPremiumHosterUrls': {
            'path': '/accountsV2/listPremiumHosterUrls',
        },
        'refreshAccounts': {
            'path': '/accountsV2/refreshAccounts',
        },
        'removeAccounts': {
            'path': '/accountsV2/removeAccounts',
        },
        'removeBasicAuths': {
            'path': '/accountsV2/removeBasicAuths',
        },
        'setUserNameAndPassword': {
            'path': '/accountsV2/setUserNameAndPassword',
        },
        'updateBasicAuth': {
            'path': '/accountsV2/updateBasicAuth',
        }
    },
    'system': {
        'exitJD': {
            'path': '/system/exitJD',
        },
        'restartJD': {
            'path': '/system/restartJD',
        },
        'hibernateOS': {
            'path': '/system/hibernateOS',
        },
        'shutdownOS': {
            'path': '/system/shutdownOS',
        },
        'standbyOS': {
            'path': '/system/standbyOS',
        },
        'getStorageInfos': {
            'path': '/system/getStorageInfos?path',
        }
    },
    'jd': {
        'getCoreRevision': {
            'path': '/jd/getCoreRevision',
        }
    },
    'update': {
        'restartAndUpdate': {
            'path': '/update/restartAndUpdate',
        },
        'runUpdateCheck': {
            'path': '/update/runUpdateCheck',
        },
        'isUpdateAvailable': {
            'path': '/update/isUpdateAvailable',
        }
    },
    'config': {
        'list': {
            'path': '/config/list',
        },
        'listEnum': {
            'path': '/config/listEnum',
        },
        'get': {
            'path': '/config/get',
        },
        'getDefault': {
            'path': '/config/getDefault',
        },
        'query': {
            'path': '/config/query',
        },
        'reset': {
            'path': '/config/reset',
        },
        'set': {
            'path': '/config/set',
        }
    },
    'downloadController': {
        'start': {
            'path': '/downloadcontroller/start',
        },
        'stop': {
            'path': '/downloadcontroller/stop',
        },
        'pause': {
            'path': '/downloadcontroller/pause',
        },
        'getSpeedInBps': {
            'path': '/downloadcontroller/getSpeedInBps',
        },
        'forceDownload': {
            'path': '/downloadcontroller/forceDownload',
        },
        'getCurrentState': {
            'path': '/downloadcontroller/getCurrentState',
        }
    },
    'extension': {
        'list': {
            'path': '/extensions/list',
        },
        'install': {
            'path': '/extensions/install',
        },
        'isInstalled': {
            'path': '/extensions/isInstalled',
        },
        'isEnabled': {
            'path': '/extensions/isEnabled',
        },
        'setEnabled': {
            'path': '/extensions/setEnabled',
        }
    },
    'dialog': {
        'answer': {
            'path': '/dialogs/answer',
        },
        'get': {
            'path': '/dialogs/get',
        },
        'getTypeInfo': {
            'path': '/dialogs/getTypeInfo',
        },
        'list': {
            'path': '/dialogs/list',
        }
    },
    'linkgrabber': {
        'clearList': {
            'path': '/linkgrabberv2/clearList',
        },
        'moveToDownloadlist': {
            'path': '/linkgrabberv2/moveToDownloadlist',
        },
        'queryLinks': {
            'path': '/linkgrabberv2/queryLinks',
        },
        'cleanup': {
            'path': '/linkgrabberv2/cleanup',
        },
        'addContainer': {
            'path': '/linkgrabberv2/addContainer',
        },
        'getDownloadUrls': {
            'path': '/linkgrabberv2/getDownloadUrls',
        },
        'setPriority': {
            'path': '/linkgrabberv2/setPriority',
        },
        'setEnabled': {
            'path': '/linkgrabberv2/setEnabled',
        },
        'getVariants': {
            'path': '/linkgrabberv2/getVariants',
        },
        'isCollecting': {
            'path': '/linkgrabberv2/isCollecting',
        },
        'removeLinks': {
            'path': '/linkgrabberv2/removeLinks',
        },
        'renamePackage': {
            'path': '/linkgrabberv2/renamePackage',
        },
        'queryPackages': {
            'path': '/linkgrabberv2/queryPackages',
        },
        'renameLink': {
            'path': '/linkgrabberv2/renameLink',
        },
        'movetoNewPackage': {
            'path': '/linkgrabberv2/movetoNewPackage',
        },
        'addLinks': {
            'path': '/linkgrabberv2/addLinks',
        },
        'getPackageCount': {
            'path': '/linkgrabberv2/getPackageCount',
        },
        'help': {
            'path': '/linkgrabberv2/help',
        }
    },
    'downloads': {
        'queryLinks': {
            'path': '/downloadsV2/queryLinks',
        },
        'queryPackages': {
            'path': '/downloadsV2/queryPackages',
        },
        'cleanup': {
            'path': '/downloadsV2/cleanup',
        },
        'setEnabled': {
            'path': '/downloadsV2/setEnabled',
        },
        'forceDownload': {
            'path': '/downloadsV2/forceDownload',
        },
        'setDownloadDirectory': {
            'path': '/downloadsV2/setDownloadDirectory',
        },
        'removeLinks': {
            'path': '/downloadsV2/removeLinks',
        },
        'resetLinks': {
            'path': '/downloadsV2/resetLinks',
        },
        'movetoNewPackage': {
            'path': '/downloadsV2/movetoNewPackage',
        }
    },
    'captcha': {
        'list': {
            'path': '/captcha/list',
        },
        'get': {
            'path': '/captcha/get',
        },
        'solve': {
            'path': '/captcha/solve',
        }
    },
    'reconnect': {
        'doReconnect': {
            'path': '/reconnect/doReconnect',
        }
    },
    'toolbar': {
        'getStatus': {
            'path': '/toolbar/getStatus',
        },
        'toggleDownloadSpeedLimit': {
            'path': '/toolbar/toggleDownloadSpeedLimit',
        }
    },
    'core': {
        'connect': {
            'path': '/my/connect',
        },
        'reconnect': {
            'path': '/my/reconnect',
        },
        'disconnect': {
            'path': '/my/disconnect',
        },
        'listdevices': {
            'path': '/my/listdevices',
        },
        'ping': {
            'path': '/device/ping',
        },
        'getDirectConnectionInfos': {
            'path': '/device/getDirectConnectionInfos',
        }
    }
};

/**
 * Flattens the table to the sorted list of unique wire paths.
 * @returns {string[]} Sorted endpoint paths.
 */
export function listEndpointPaths() {
    const paths = new Set();
    for (const section of Object.values(ENDPOINTS)) {
        for (const endpoint of Object.values(section)) paths.add(endpoint.path);
    }
    return [...paths].sort();
}
