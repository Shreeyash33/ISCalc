import { describe, expect, it } from 'vitest';
import * as engine from '@iscalc/engine';

describe('@iscalc/engine', () => {
  it('is importable as a shared package', () => {
    expect(engine).toBeDefined();
  });
});
