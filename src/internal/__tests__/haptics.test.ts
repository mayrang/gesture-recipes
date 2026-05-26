import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('triggerThresholdHaptic', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.doUnmock('expo-haptics');
    vi.doUnmock('react-native-haptic-feedback');
  });
  afterEach(() => vi.restoreAllMocks());

  /**
   * Lazy resolution: first call primes the cache, then we tick the event loop
   * and call again. The second call uses the cached fn.
   */
  async function primeAndFire(fire: () => void): Promise<void> {
    fire();                       // first call: kicks off async resolve
    await new Promise((r) => setTimeout(r, 10));  // let the dynamic import settle
    fire();                       // second call: uses cached fn
  }

  it('no-ops when neither haptic lib is installed', async () => {
    const { triggerThresholdHaptic } = await import('../haptics');
    await primeAndFire(triggerThresholdHaptic);
    // No throw, nothing to assert beyond "did not throw".
    expect(() => triggerThresholdHaptic()).not.toThrow();
  });

  it('calls expo-haptics impactAsync when available', async () => {
    const impactAsync = vi.fn();
    vi.doMock('expo-haptics', () => ({
      impactAsync,
      ImpactFeedbackStyle: { Light: 'light' },
    }));
    const { triggerThresholdHaptic } = await import('../haptics');
    await primeAndFire(triggerThresholdHaptic);
    expect(impactAsync).toHaveBeenCalledWith('light');
  });

  it('falls back to react-native-haptic-feedback when expo-haptics is not available', async () => {
    const trigger = vi.fn();
    vi.doMock('react-native-haptic-feedback', () => ({ default: { trigger } }));
    const { triggerThresholdHaptic } = await import('../haptics');
    await primeAndFire(triggerThresholdHaptic);
    expect(trigger).toHaveBeenCalledWith('impactLight', expect.any(Object));
  });
});
