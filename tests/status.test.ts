import { describe, expect, it } from 'vitest';
import { canTransition, nextStatusOrThrow } from '../lib/status';

describe('submission status transitions', () => {
  it('allows NOT_SENT -> SENT', () => {
    expect(canTransition('NOT_SENT', 'SENT')).toBe(true);
  });

  it('blocks NOT_SENT -> DECLINED', () => {
    expect(canTransition('NOT_SENT', 'DECLINED')).toBe(false);
  });

  it('throws for invalid transition', () => {
    expect(() => nextStatusOrThrow('DECLINED', 'SENT')).toThrow();
  });
});
