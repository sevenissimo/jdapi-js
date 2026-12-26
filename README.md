# MyJDownloader API for JavaScript (ESM) Client

The `MyJDownloader API for JavaScript (ESM) Client` library is a modern, pragmatic implementation that provides a complete and secure interface for communicating with the remote My.JDownloader API. It acts as a **reliable API base** for building **modern clients** (e.g., web dashboards, CLI tools, or automation scripts). It allows users to manage and automate all JDownloader functionalities (such as adding links, managing downloads, and controlling devices) via JavaScript code.

## Rationale

I found the official [MyJDownloader documentation](https://my.jdownloader.org/developers/index.html) **incomplete, imprecise, outdated, and unreliable**, making development based solely on it highly impractical.

> "The API changes regularly, changes in this document will happen every so often" - MyJDownloader Developers

This project was initiated by porting the proven and reliable logic from the [My.Jdownloader-API-Python-Library](https://github.com/mmarquezs/My.Jdownloader-API-Python-Library) to ensure stability and correctness in the JavaScript environment.

## Features

* **ESM and CJS**: `import` from Node.js (20+) or modern browsers; `require` (CJS) and a classic-script browser global (`window.JDApi` via `dist/jdapi.global.min.js`) are also supported.

* **Zero Dependencies**: Relies on native `crypto.subtle` and `fetch` API.

* **Security**: Handles the mandatory API security procedure using **AES-128-CBC** encryption of device payloads and **HMAC-SHA256** signatures on cloud GET requests. Session secrets are stored non-enumerably and are never persisted by the library.

* **Async/Await**: Fully asynchronous architecture; requests are serialized internally so parallel calls are safe.

* **Direct Connection**: Support for local IP connection with automatic fallback to Relay. Warning: the deprecated direct RemoteAPI (`directConnect`) is plaintext HTTP and unauthenticated — trusted local networks only, never expose it publicly.

## Installation

```bash
npm install @sevenissimo/jdapi
```

## Usage

ES Modules (Node.js):

```javascript
import { JDApiClient } from '@sevenissimo/jdapi';

(async () => {
    // 1. Initialize the API client
    const api = new JDApiClient();

    // 2. Set the application key (optional, but recommended)
    api.setAppKey("My_New_JD_Client_0.1");

    // 3. Connect using username and password
    await api.connect("email@example.com", "password");

    // 4. Get a specific device by name, or the first available device
    const device = api.getDevice();

    // 5. Query the packages list from the download queue
    const queryParams = {
        "bytesLoaded" : true,
        "bytesTotal" : true,
        "comment" : false,
        "enabled" : true,
        "eta" : true,
        "priority" : false,
        "finished" : true,
        "running" : true,
        "speed" : true,
        "status" : true,
        "childCount" : true,
        "hosts" : true,
        "saveTo" : true,
        "maxResults" : -1,
        "startAt" : 0,
    };

    const packages = await device.downloads.queryPackages([queryParams]);

    console.log(`Successfully retrieved ${packages.length} packages from device:`, device.name);
    // console.log(packages); // Uncomment to see package details
})();
```

Resuming a session without the password: `exportSession()` returns a plain
JSON-serializable object (no password, email or login secret inside) that an
application can persist — in storage of its own choosing and under its own
protection — so a later page load can resume with `restoreSession()`:

```javascript
import { JDApiClient } from '@sevenissimo/jdapi';

// After connect(), capture the session for a later reload:
const exported = api.exportSession();
// (store `exported` yourself, encrypted/at-rest protected like a refresh token)

// After a reload, resume without the password:
const api2 = new JDApiClient();
await api2.restoreSession(exported);
// restoreSession() validates via reconnect() and rotates the tokens:
// persist api2.exportSession() again instead of the old object.
// Invalid, expired or disconnected sessions throw a typed error
// (TypeError/MYJDDecodeException/MYJDSessionException) and leave the
// client disconnected. The library itself never writes to storage.
```

CommonJS and browser:

```javascript
const { JDApiClient } = require('@sevenissimo/jdapi');
// or, in a browser via the `@sevenissimo/jdapi/browser` entry point:
// import { JDApiClient } from '@sevenissimo/jdapi/browser';
// or load dist/jdapi.global.min.js as a classic script and use window.JDApi.
```

Alternatively, `createClient({ sessionStore })` (see `src/facade.js`) wraps
connect/device-selection/dispose and can remember the selected device in a
non-secret session store (`createSessionStore`, `createBrowserSessionStore`).

## Development

* **Build**: Minify and bundle using esbuild (ESM, CJS and browser-global builds, plus generated types).
```bash
npm run build
```

* **Docs**: Generate JSDoc documentation.
```bash
npm run docs
```

* **Tests**: Unit/protocol tests run against a fake encrypted server; live tests are gated and need playground credentials.
```bash
npm test
JD_LIVE=1 JD_CREDS_FILE=/path/to/MyJDownloaderSettings.json npm run test:live
```

## Credits

This library is a direct port of the Python library created by **mmarquezs**.
Original Repo: [My.Jdownloader-API-Python-Library](https://github.com/mmarquezs/My.Jdownloader-API-Python-Library)
