import { vi } from 'vitest';

// react-native — only what we actually import from
vi.mock('react-native', () => ({
  Platform: {
    OS: 'ios',
    select: <T,>(spec: { ios?: T; android?: T; default?: T }) => spec.ios ?? spec.default,
  },
  I18nManager: { isRTL: false, getConstants: () => ({ isRTL: false }) },
  StyleSheet: {
    create: <T extends Record<string, unknown>>(s: T) => s,
    flatten: (s: unknown) => s,
    hairlineWidth: 1,
    absoluteFillObject: {},
  },
  View: 'View',
  Text: 'Text',
  Pressable: 'Pressable',
  AccessibilityInfo: {
    isReduceMotionEnabled: vi.fn().mockResolvedValue(false),
    isScreenReaderEnabled: vi.fn().mockResolvedValue(false),
    addEventListener: vi.fn(() => ({ remove: vi.fn() })),
  },
}));

// react-native-reanimated — barely-functional shim
vi.mock('react-native-reanimated', () => {
  const useSharedValue = <T,>(initial: T) => ({ value: initial });
  const useAnimatedStyle = (worklet: () => Record<string, unknown>) => worklet();
  const withSpring = (target: unknown, _config?: unknown) => target;
  const withTiming = (target: unknown, _config?: unknown) => target;
  const runOnJS = <F extends (...args: never[]) => unknown>(fn: F) => fn;
  return {
    default: { View: 'Animated.View', createAnimatedComponent: (c: unknown) => c },
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    runOnJS,
    interpolate: (x: number, input: number[], output: number[]) => {
      if (x <= input[0]) return output[0];
      if (x >= input[input.length - 1]) return output[output.length - 1];
      let i = 0;
      for (let k = 1; k < input.length; k++) {
        if (x <= input[k]) { i = k - 1; break; }
      }
      const t = (x - input[i]) / (input[i + 1] - input[i]);
      return output[i] + t * (output[i + 1] - output[i]);
    },
    Extrapolation: { CLAMP: 'clamp' },
    useDerivedValue: (worklet: () => unknown) => ({ value: worklet() }),
  };
});

// react-native-gesture-handler — capture builder calls for inspection
vi.mock('react-native-gesture-handler', () => {
  class PanBuilder {
    config: Record<string, unknown> = {};
    activeOffsetX(v: unknown) { this.config.activeOffsetX = v; return this; }
    failOffsetY(v: unknown) { this.config.failOffsetY = v; return this; }
    onUpdate(fn: unknown) { this.config.onUpdate = fn; return this; }
    onEnd(fn: unknown) { this.config.onEnd = fn; return this; }
    onBegin(fn: unknown) { this.config.onBegin = fn; return this; }
    onFinalize(fn: unknown) { this.config.onFinalize = fn; return this; }
    enabled(v: unknown) { this.config.enabled = v; return this; }
  }
  return {
    Gesture: { Pan: () => new PanBuilder() },
    GestureDetector: ({ children }: { children: unknown }) => children,
  };
});
