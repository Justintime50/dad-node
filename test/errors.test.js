import { describe, expect, it } from 'vitest';

import { random } from '../index.js';

describe('Bad Data', function () {
  it('returns an error when bad data is passed', async function () {
    await expect(random('BAD_DATA')).rejects.toThrow(Error);
  });

  it('returns an error when no data is passed', async function () {
    await expect(random()).rejects.toThrow(Error);
  });
});
