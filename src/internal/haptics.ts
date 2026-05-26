type HapticFn = () => void;

let cached: HapticFn | null = null;
let resolving: Promise<void> | null = null;

async function resolve(): Promise<void> {
  // Try expo-haptics first.
  try {
    const expo = await import('expo-haptics' as string);
    cached = () => (expo as { impactAsync: (s: unknown) => unknown; ImpactFeedbackStyle: { Light: unknown } }).impactAsync(
      (expo as { ImpactFeedbackStyle: { Light: unknown } }).ImpactFeedbackStyle.Light,
    );
    return;
  } catch {
    // not installed
  }
  // Fall back to react-native-haptic-feedback.
  try {
    const mod = await import('react-native-haptic-feedback' as string);
    const rnhf = (mod as { default: { trigger: (s: string, o: unknown) => void } }).default;
    cached = () => rnhf.trigger('impactLight', { enableVibrateFallback: false, ignoreAndroidSystemSettings: false });
    return;
  } catch {
    // not installed
  }
  // Neither available — silent no-op.
  cached = () => {};
}

/**
 * Fire a light impact when the swipe crosses the threshold.
 *
 * The first call may be a silent no-op while the optional haptic library
 * loads. Subsequent calls fire normally. For a 60-fps gesture, the load
 * completes well before the second threshold cross, so a single missed
 * haptic at app start is acceptable.
 */
export function triggerThresholdHaptic(): void {
  if (cached) {
    cached();
    return;
  }
  if (!resolving) {
    resolving = resolve();
  }
}

/** Test-only: clear resolution state between tests. */
export function _resetForTests(): void {
  cached = null;
  resolving = null;
}
