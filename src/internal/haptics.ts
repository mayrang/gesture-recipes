type HapticFn = () => void;

let cached: HapticFn | null = null;

// Top-level await: module is not "resolved" until this completes.
// This ensures `cached` is set before any consumer calls triggerThresholdHaptic.
await (async () => {
  // Try expo-haptics first (newer codebases).
  try {
    const expo = await import('expo-haptics');
    cached = () => (expo as any).impactAsync((expo as any).ImpactFeedbackStyle.Light);
    return;
  } catch {
    // not installed
  }
  // Fall back to react-native-haptic-feedback (older codebases).
  try {
    const mod = await import('react-native-haptic-feedback');
    const rnhf = (mod as any).default;
    cached = () => rnhf.trigger('impactLight', { enableVibrateFallback: false, ignoreAndroidSystemSettings: false });
    return;
  } catch {
    // not installed
  }
  // Neither available — silent no-op.
  cached = () => {};
})();

export function triggerThresholdHaptic(): void {
  (cached ?? (() => {}))();
}

/** Test-only: clear the cached resolution between test cases. */
export function _resetForTests(): void {
  cached = null;
}
