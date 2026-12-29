import { execFile } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

import { assert, describe, it, vi } from 'vitest';

const execFileAsync = promisify(execFile);
const cliPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'cli.js');

describe('CLI Implementation', function () {
  it('prints a random address from the US_UT list to console', async function () {
    const { stdout } = await execFileAsync(process.execPath, [cliPath, 'US_UT']);
    assert.notInclude(stdout, 'Promise');
    assert.include(stdout, "state: 'UT'");

    const originalArgv = process.argv;
    process.argv = [originalArgv[0], cliPath, 'US_UT'];
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    try {
      vi.resetModules();
      await import('../cli.js');
      await vi.waitFor(() => {
        assert.equal(log.mock.calls.length, 1);
      });
      assert.equal(log.mock.calls[0][0].state, 'UT');
    } finally {
      log.mockRestore();
      process.argv = originalArgv;
    }
  });
});
