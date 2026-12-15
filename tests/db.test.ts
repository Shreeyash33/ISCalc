import { describe, expect, it } from 'vitest';
import { entities } from '@iscalc/db';

describe('@iscalc/db', () => {
  it('exposes the entities table schema', () => {
    expect(entities).toBeDefined();
    expect(typeof entities).toBe('object');
  });
});
