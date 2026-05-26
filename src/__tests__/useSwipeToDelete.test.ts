import { describe, expect, it } from 'vitest';
import { computeNextTranslation, resolveVelocityThreshold } from '../useSwipeToDelete';

describe('resolveVelocityThreshold', () => {
  it('returns the user-provided value when set', () => {
    expect(resolveVelocityThreshold(700, 'ios')).toBe(700);
  });

  it('falls back to the platform default when unset', () => {
    expect(resolveVelocityThreshold(undefined, 'ios')).toBe(500);
    expect(resolveVelocityThreshold(undefined, 'android')).toBe(600);
  });
});

describe('computeNextTranslation', () => {
  it('returns 0 when no actions on the swipe direction', () => {
    const next = computeNextTranslation({
      raw: -50,
      rightActionWidth: 0,
      leftActionWidth: 160,
    });
    // No right actions → swipe-left should not move.
    expect(next).toBe(0);
  });

  it('clamps with rubber-band when right-swiping past leftActionWidth', () => {
    const next = computeNextTranslation({
      raw: 300,
      rightActionWidth: 160,
      leftActionWidth: 80,
    });
    expect(next).toBeGreaterThan(80);
    expect(next).toBeLessThan(300);
  });

  it('returns raw when within action zone', () => {
    expect(computeNextTranslation({ raw: -80, rightActionWidth: 160, leftActionWidth: 0 })).toBe(-80);
  });
});
