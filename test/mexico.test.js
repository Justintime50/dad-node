import { assert, beforeAll, describe, expect, it } from 'vitest';

import { list, random } from '../index.js';

describe('MX MX Address Data', function () {
  let address;
  let addresses;

  beforeAll(async function () {
    address = await random('MX_MX');
    addresses = await list('MX_MX');
  });

  it('returns a random MX address', function () {
    assert.equal(address.country, 'MX');
  });

  it('returns a list of MX addresses with a length of 5', function () {
    assert.equal(addresses.length, 5);
  });

  it('returns only MX addresses from the list', function () {
    addresses.forEach(function (singleAddress) {
      assert.equal(singleAddress.country, 'MX');
    });
  });

  it('ensures the data structure of all MX addresses are uniform', function () {
    addresses.forEach(function (singleAddress) {
      expect(singleAddress).toEqual(
        expect.objectContaining({
          street1: expect.any(String),
          street2: expect.any(String),
          city: expect.any(String),
          state: expect.any(String),
          zip: expect.any(String),
          country: expect.any(String),
        })
      );
    });
  });
});
