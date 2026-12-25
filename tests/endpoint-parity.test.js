import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { listEndpointPaths } from '../src/namespaces/endpoints.js';

// Fixture generated from the Python reference library (mmarquezs):
// every device.action/request_api path, resolved against each class url.
const pythonEndpoints = JSON.parse(
    fs.readFileSync(new URL('./fixtures/python-endpoints.json', import.meta.url), 'utf8')
);

test('endpoint table matches the Python reference exactly', () => {
    assert.deepEqual(listEndpointPaths(), [...pythonEndpoints].sort());
});
