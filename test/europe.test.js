import { assert, beforeAll, describe, expect, it } from 'vitest';

import { list, random } from '../index.js';

describe('EU DE Address Data', function () {
  let address;
  let addresses;

  beforeAll(async function () {
    address = await random('EU_DE');
    addresses = await list('EU_DE');
  });

  it('returns a random DE address', function () {
    assert.equal(address.country, 'DE');
  });

  it('returns a list of DE addresses with a length of 5', function () {
    assert.equal(addresses.length, 5);
  });

  it('returns only DE addresses from the list', function () {
    addresses.forEach(function (singleAddress) {
      assert.equal(singleAddress.country, 'DE');
    });
  });

  it('ensures the data structure of all DE addresses are uniform', function () {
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

describe('EU ES Address Data', function () {
  let address;
  let addresses;

  beforeAll(async function () {
    address = await random('EU_ES');
    addresses = await list('EU_ES');
  });

  it('returns a random ES address', function () {
    assert.equal(address.country, 'ES');
  });

  it('returns a list of ES addresses with a length of 5', function () {
    assert.equal(addresses.length, 5);
  });

  it('returns only ES addresses from the list', function () {
    addresses.forEach(function (singleAddress) {
      assert.equal(singleAddress.country, 'ES');
    });
  });

  it('ensures the data structure of all ES addresses are uniform', function () {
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

describe('EU FR Address Data', function () {
  let address;
  let addresses;

  beforeAll(async function () {
    address = await random('EU_FR');
    addresses = await list('EU_FR');
  });

  it('returns a random FR address', function () {
    assert.equal(address.country, 'FR');
  });

  it('returns a list of FR addresses with a length of 5', function () {
    assert.equal(addresses.length, 5);
  });

  it('returns only FR addresses from the list', function () {
    addresses.forEach(function (singleAddress) {
      assert.equal(singleAddress.country, 'FR');
    });
  });

  it('ensures the data structure of all FR addresses are uniform', function () {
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

describe('EU UK Address Data', function () {
  let address;
  let addresses;

  beforeAll(async function () {
    address = await random('EU_UK');
    addresses = await list('EU_UK');
  });

  it('returns a random UK address', function () {
    assert.equal(address.country, 'UK');
  });

  it('returns a list of UK addresses with a length of 5', function () {
    assert.equal(addresses.length, 5);
  });

  it('returns only UK addresses from the list', function () {
    addresses.forEach(function (singleAddress) {
      assert.equal(singleAddress.country, 'UK');
    });
  });

  it('ensures the data structure of all UK addresses are uniform', function () {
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
