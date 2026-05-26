import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  defaultVelocityThreshold,
  openSpringConfig,
  closeSpringConfig,
} from '../animation';

afterEach(() => vi.unstubAllGlobals());

describe('openSpringConfig', () => {
  it('uses damping=25 on iOS', () => {
    expect(openSpringConfig('ios').damping).toBe(25);
  });

  it('uses damping=22 on Android', () => {
    expect(openSpringConfig('android').damping).toBe(22);
  });

  it('has stiffness=250 across platforms', () => {
    expect(openSpringConfig('ios').stiffness).toBe(250);
    expect(openSpringConfig('android').stiffness).toBe(250);
  });

  it('has mass=0.6', () => {
    expect(openSpringConfig('ios').mass).toBe(0.6);
  });
});

describe('closeSpringConfig', () => {
  it('is faster than open (higher stiffness)', () => {
    expect(closeSpringConfig('ios').stiffness).toBeGreaterThan(openSpringConfig('ios').stiffness);
  });

  it('uses same damping as open', () => {
    expect(closeSpringConfig('ios').damping).toBe(openSpringConfig('ios').damping);
    expect(closeSpringConfig('android').damping).toBe(openSpringConfig('android').damping);
  });
});

describe('defaultVelocityThreshold', () => {
  it('returns 500 on iOS', () => {
    expect(defaultVelocityThreshold('ios')).toBe(500);
  });

  it('returns 600 on Android', () => {
    expect(defaultVelocityThreshold('android')).toBe(600);
  });
});
