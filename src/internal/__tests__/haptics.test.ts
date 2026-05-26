import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('triggerThresholdHaptic', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.doUnmock('expo-haptics');
    vi.doUnmock('react-native-haptic-feedback');
  });
  afterEach(() => vi.restoreAllMocks());

  it('no-ops when neither haptic lib is installed', async () => {
    const { triggerThresholdHaptic } = await import('../haptics');
    // No mocks for optional deps → resolveHaptic returns no-op.
    expect(() => triggerThresholdHaptic()).not.toThrow();
  });

  it('calls expo-haptics impactAsync when available', async () => {
    const impactAsync = vi.fn();
    vi.doMock('expo-haptics', () => ({
      impactAsync,
      ImpactFeedbackStyle: { Light: 'light' },
    }));
    const { triggerThresholdHaptic } = await import('../haptics');
    triggerThresholdHaptic();
    expect(impactAsync).toHaveBeenCalledWith('light');
  });

  it('falls back to react-native-haptic-feedback when expo-haptics is not available', async () => {
    const trigger = vi.fn();
    vi.doMock('react-native-haptic-feedback', () => ({ default: { trigger } }));
    const { triggerThresholdHaptic } = await import('../haptics');
    triggerThresholdHaptic();
    expect(trigger).toHaveBeenCalledWith('impactLight', expect.any(Object));
  });
});
