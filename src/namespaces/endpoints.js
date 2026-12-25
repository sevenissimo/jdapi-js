/**
 * Declarative endpoint table: single source of truth for every wire path
 * and HTTP method. Namespace controllers reference these entries instead
 * of hard-coding path fragments. Keys mirror the Python reference library.
 */
export const ENDPOINTS = {
    'accounts': {
        'addAccount': {
            'path': '/accountsV2/addAccount',
            'method': 'POST'
        },
        'addBasicAuth': {
            'path': '/accountsV2/addBasicAuth',
            'method': 'POST'
        },
        'disableAccounts': {
            'path': '/accountsV2/disableAccounts',
            'method': 'POST'
        },
        'enableAccounts': {
            'path': '/accountsV2/enableAccounts',
            'method': 'POST'
        },
        'getPremiumHosterUrl': {
            'path': '/accountsV2/getPremiumHosterUrl',
            'method': 'POST'
        },
        'listAccounts': {
            'path': '/accountsV2/listAccounts',
            'method': 'POST'
        },
        'listBasicAuth': {
            'path': '/accountsV2/listBasicAuth',
            'method': 'POST'
        },
        'listPremiumHoster': {
            'path': '/accountsV2/listPremiumHoster',
            'method': 'POST'
        },
        'listPremiumHosterUrls': {
            'path': '/accountsV2/listPremiumHosterUrls',
            'method': 'POST'
        },
        'refreshAccounts': {
            'path': '/accountsV2/refreshAccounts',
            'method': 'POST'
        },
        'removeAccounts': {
            'path': '/accountsV2/removeAccounts',
            'method': 'POST'
        },
        'removeBasicAuths': {
            'path': '/accountsV2/removeBasicAuths',
            'method': 'POST'
        },
        'setUserNameAndPassword': {
            'path': '/accountsV2/setUserNameAndPassword',
            'method': 'POST'
        },
        'updateBasicAuth': {
            'path': '/accountsV2/updateBasicAuth',
            'method': 'POST'
        }
    },
    'system': {
        'exitJD': {
            'path': '/system/exitJD',
            'method': 'POST'
        },
        'restartJD': {
            'path': '/system/restartJD',
            'method': 'POST'
        },
        'hibernateOS': {
            'path': '/system/hibernateOS',
            'method': 'POST'
        },
        'shutdownOS': {
            'path': '/system/shutdownOS',
            'method': 'POST'
        },
        'standbyOS': {
            'path': '/system/standbyOS',
            'method': 'POST'
        },
        'getStorageInfos': {
            'path': '/system/getStorageInfos?path',
            'method': 'POST'
        }
    },
    'jd': {
        'getCoreRevision': {
            'path': '/jd/getCoreRevision',
            'method': 'POST'
        }
    },
    'update': {
        'restartAndUpdate': {
            'path': '/update/restartAndUpdate',
            'method': 'POST'
        },
        'runUpdateCheck': {
            'path': '/update/runUpdateCheck',
            'method': 'POST'
        },
        'isUpdateAvailable': {
            'path': '/update/isUpdateAvailable',
            'method': 'POST'
        }
    },
    'config': {
        'list': {
            'path': '/config/list',
            'method': 'POST'
        },
        'listEnum': {
            'path': '/config/listEnum',
            'method': 'POST'
        },
        'get': {
            'path': '/config/get',
            'method': 'POST'
        },
        'getDefault': {
            'path': '/config/getDefault',
            'method': 'POST'
        },
        'query': {
            'path': '/config/query',
            'method': 'POST'
        },
        'reset': {
            'path': '/config/reset',
            'method': 'POST'
        },
        'set': {
            'path': '/config/set',
            'method': 'POST'
        }
    },
    'downloadController': {
        'start': {
            'path': '/downloadcontroller/start',
            'method': 'POST'
        },
        'stop': {
            'path': '/downloadcontroller/stop',
            'method': 'POST'
        },
        'pause': {
            'path': '/downloadcontroller/pause',
            'method': 'POST'
        },
        'getSpeedInBps': {
            'path': '/downloadcontroller/getSpeedInBps',
            'method': 'POST'
        },
        'forceDownload': {
            'path': '/downloadcontroller/forceDownload',
            'method': 'POST'
        },
        'getCurrentState': {
            'path': '/downloadcontroller/getCurrentState',
            'method': 'POST'
        }
    },
    'extension': {
        'list': {
            'path': '/extensions/list',
            'method': 'POST'
        },
        'install': {
            'path': '/extensions/install',
            'method': 'POST'
        },
        'isInstalled': {
            'path': '/extensions/isInstalled',
            'method': 'POST'
        },
        'isEnabled': {
            'path': '/extensions/isEnabled',
            'method': 'POST'
        },
        'setEnabled': {
            'path': '/extensions/setEnabled',
            'method': 'POST'
        }
    },
    'dialog': {
        'answer': {
            'path': '/dialogs/answer',
            'method': 'POST'
        },
        'get': {
            'path': '/dialogs/get',
            'method': 'POST'
        },
        'getTypeInfo': {
            'path': '/dialogs/getTypeInfo',
            'method': 'POST'
        },
        'list': {
            'path': '/dialogs/list',
            'method': 'POST'
        }
    },
    'linkgrabber': {
        'clearList': {
            'path': '/linkgrabberv2/clearList',
            'method': 'POST'
        },
        'moveToDownloadlist': {
            'path': '/linkgrabberv2/moveToDownloadlist',
            'method': 'POST'
        },
        'queryLinks': {
            'path': '/linkgrabberv2/queryLinks',
            'method': 'POST'
        },
        'cleanup': {
            'path': '/linkgrabberv2/cleanup',
            'method': 'POST'
        },
        'addContainer': {
            'path': '/linkgrabberv2/addContainer',
            'method': 'POST'
        },
        'getDownloadUrls': {
            'path': '/linkgrabberv2/getDownloadUrls',
            'method': 'POST'
        },
        'setPriority': {
            'path': '/linkgrabberv2/setPriority',
            'method': 'POST'
        },
        'setEnabled': {
            'path': '/linkgrabberv2/setEnabled',
            'method': 'POST'
        },
        'getVariants': {
            'path': '/linkgrabberv2/getVariants',
            'method': 'POST'
        },
        'isCollecting': {
            'path': '/linkgrabberv2/isCollecting',
            'method': 'POST'
        },
        'removeLinks': {
            'path': '/linkgrabberv2/removeLinks',
            'method': 'POST'
        },
        'renamePackage': {
            'path': '/linkgrabberv2/renamePackage',
            'method': 'POST'
        },
        'queryPackages': {
            'path': '/linkgrabberv2/queryPackages',
            'method': 'POST'
        },
        'renameLink': {
            'path': '/linkgrabberv2/renameLink',
            'method': 'POST'
        },
        'movetoNewPackage': {
            'path': '/linkgrabberv2/movetoNewPackage',
            'method': 'POST'
        },
        'addLinks': {
            'path': '/linkgrabberv2/addLinks',
            'method': 'POST'
        },
        'getPackageCount': {
            'path': '/linkgrabberv2/getPackageCount',
            'method': 'POST'
        },
        'help': {
            'path': '/linkgrabberv2/help',
            'method': 'GET'
        }
    },
    'downloads': {
        'queryLinks': {
            'path': '/downloadsV2/queryLinks',
            'method': 'POST'
        },
        'queryPackages': {
            'path': '/downloadsV2/queryPackages',
            'method': 'POST'
        },
        'cleanup': {
            'path': '/downloadsV2/cleanup',
            'method': 'POST'
        },
        'setEnabled': {
            'path': '/downloadsV2/setEnabled',
            'method': 'POST'
        },
        'forceDownload': {
            'path': '/downloadsV2/forceDownload',
            'method': 'POST'
        },
        'setDownloadDirectory': {
            'path': '/downloadsV2/setDownloadDirectory',
            'method': 'POST'
        },
        'removeLinks': {
            'path': '/downloadsV2/removeLinks',
            'method': 'POST'
        },
        'resetLinks': {
            'path': '/downloadsV2/resetLinks',
            'method': 'POST'
        },
        'movetoNewPackage': {
            'path': '/downloadsV2/movetoNewPackage',
            'method': 'POST'
        }
    },
    'captcha': {
        'list': {
            'path': '/captcha/list',
            'method': 'POST'
        },
        'get': {
            'path': '/captcha/get',
            'method': 'POST'
        },
        'solve': {
            'path': '/captcha/solve',
            'method': 'POST'
        }
    },
    'reconnect': {
        'doReconnect': {
            'path': '/reconnect/doReconnect',
            'method': 'POST'
        }
    },
    'toolbar': {
        'getStatus': {
            'path': '/toolbar/getStatus',
            'method': 'POST'
        },
        'toggleDownloadSpeedLimit': {
            'path': '/toolbar/toggleDownloadSpeedLimit',
            'method': 'POST'
        }
    },
    'core': {
        'connect': {
            'path': '/my/connect',
            'method': 'GET'
        },
        'reconnect': {
            'path': '/my/reconnect',
            'method': 'GET'
        },
        'disconnect': {
            'path': '/my/disconnect',
            'method': 'GET'
        },
        'listdevices': {
            'path': '/my/listdevices',
            'method': 'GET'
        },
        'ping': {
            'path': '/device/ping',
            'method': 'GET'
        },
        'getDirectConnectionInfos': {
            'path': '/device/getDirectConnectionInfos',
            'method': 'POST'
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
