import os from 'node:os';

import { assert, beforeAll, describe, expect, it } from 'vitest';

import { isoCountryCodes } from '../index.js';

describe('ISO Country Code Data', function () {
  let isoData;

  beforeAll(async function () {
    isoData = await isoCountryCodes();
  });

  it('returns a list of ISO country codes with a length of 249', function () {
    assert.equal(isoData.length, 249);
  });

  it('ensures the data structure of ISO country codes are uniform', function () {
    isoData.forEach(function (singleIsoCountry) {
      expect(singleIsoCountry).toEqual(
        expect.objectContaining({
          country: expect.any(String),
          alpha_2_code: expect.any(String),
          alpha_3_code: expect.any(String),
        })
      );
    });
  });

  it('returns ISO country codes when the working directory is not the package root', async function () {
    const originalCwd = process.cwd();
    process.chdir(os.tmpdir());
    try {
      const isoDataFromOtherCwd = await isoCountryCodes();
      assert.equal(isoDataFromOtherCwd.length, 249);
    } finally {
      process.chdir(originalCwd);
    }
  });
});
