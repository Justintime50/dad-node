/* eslint-env node, mocha */
import { execFile } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

import { assert } from 'chai';

const execFileAsync = promisify(execFile);
const cliPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'cli.js');

describe('CLI Implementation', function () {
  it('prints a random address from the US_UT list to console', async function () {
    process.argv[2] = 'US_UT';
    await import('../cli.js');
  });

  it('prints an address object instead of a Promise', async function () {
    const { stdout } = await execFileAsync(process.execPath, [cliPath, 'US_UT']);
    assert.notInclude(stdout, 'Promise');
    assert.include(stdout, "state: 'UT'");
  });
});
