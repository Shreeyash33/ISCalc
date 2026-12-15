import { describe, expect, it } from 'vitest';
import { z } from 'zod';

describe('@iscalc/contracts', () => {
  it('exposes zod for shared validation', () => {
    const schema = z.string().min(1);
    expect(schema.parse('hello')).toBe('hello');
  });
});
