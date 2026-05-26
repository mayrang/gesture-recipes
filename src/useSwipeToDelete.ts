import { useCallback, useEffect, useRef } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
import {
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import {
  defaultVelocityThreshold,
  openSpringConfig,
  closeSpringConfig,
} from './internal/animation';
import { buildSwipeGesture } from './internal/gesture';
import { clampToActionZone, shouldOpen, thresholdPosition } from './internal/geometry';
import { triggerThresholdHaptic } from './internal/haptics';
import type { UseSwipeToDeleteOptions } from './types';

type ComputeArgs = { raw: number; rightActionWidth: number; leftActionWidth: number };

/** Pure helper: clamp `raw` to whichever side has actions, rubber-banding beyond. */
export function computeNextTranslation({ raw, rightActionWidth, leftActionWidth }: ComputeArgs): number {
  if (raw < 0) {
    if (rightActionWidth <= 0) return 0;
    return clampToActionZone(raw, rightActionWidth);
  }
  if (raw > 0) {
    if (leftActionWidth <= 0) return 0;
    return clampToActionZone(raw, leftActionWidth);
  }
  return 0;
}

export function resolveVelocityThreshold(user: number | undefined, platform: 'ios' | 'android'): number {
  return user ?? defaultVelocityThreshold(platform);
}

export function useSwipeToDelete(opts: UseSwipeToDeleteOptions = {}) {
  const {
    rightActionWidth = 0,
    leftActionWidth = 0,
    threshold = 0.5,
    velocityThreshold,
    haptics = true,
    onTrigger,
    onOpenChange,
    autoCloseMs = 0,
  } = opts;

  const platform = Platform.OS === 'android' ? 'android' : 'ios';
  const vThreshold = resolveVelocityThreshold(velocityThreshold, platform);

  const translateX = useSharedValue(0);
  const startX = useSharedValue(0);
  const hapticCrossed = useSharedValue(false);
  const mountedRef = useRef(true);
  const reduceMotion = useSharedValue(false);

  useEffect(() => () => { mountedRef.current = false; }, []);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) reduceMotion.value = enabled;
    });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled) => {
      reduceMotion.value = enabled;
    });
    return () => { mounted = false; sub.remove(); };
  }, [reduceMotion]);

  const fireHaptic = useCallback(() => {
    if (haptics && mountedRef.current) triggerThresholdHaptic();
  }, [haptics]);

  const autoCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearAutoClose = useCallback(() => {
    if (autoCloseTimer.current) {
      clearTimeout(autoCloseTimer.current);
      autoCloseTimer.current = null;
    }
  }, []);
  useEffect(() => clearAutoClose, [clearAutoClose]);

  // closeRef breaks the circular dep between fireOpenChange → close → fireOpenChange.
  const closeRef = useRef<() => void>(() => {});

  const fireOpenChange = useCallback((open: boolean) => {
    if (!mountedRef.current) return;
    if (open && autoCloseMs > 0) {
      clearAutoClose();
      autoCloseTimer.current = setTimeout(() => {
        if (mountedRef.current) closeRef.current();
      }, autoCloseMs);
    } else {
      clearAutoClose();
    }
    onOpenChange?.(open);
  }, [autoCloseMs, clearAutoClose, onOpenChange]);

  const fireTrigger = useCallback((side: 'left' | 'right') => {
    if (mountedRef.current) onTrigger?.(side);
  }, [onTrigger]);

  const gestureHandler = buildSwipeGesture({
    onBegin: () => {
      'worklet';
      startX.value = translateX.value;
      hapticCrossed.value = false;
    },
    onUpdate: (e) => {
      'worklet';
      const raw = startX.value + e.translationX;
      const next = clampHelperWorklet(raw, rightActionWidth, leftActionWidth);
      translateX.value = next;
      const absT = Math.abs(next);
      const side = next < 0 ? rightActionWidth : leftActionWidth;
      if (side > 0) {
        const cross = thresholdPosition(side, threshold);
        if (!hapticCrossed.value && absT >= cross) {
          hapticCrossed.value = true;
          runOnJS(fireHaptic)();
        } else if (hapticCrossed.value && absT < cross) {
          hapticCrossed.value = false;
        }
      }
    },
    onEnd: (e) => {
      'worklet';
      const t = translateX.value;
      const side = t < 0 ? rightActionWidth : leftActionWidth;
      const open = side > 0 && shouldOpen({
        translation: t,
        velocity: e.velocityX,
        actionZoneWidth: side,
        threshold,
        velocityThreshold: vThreshold,
      });
      if (open) {
        const target = t < 0 ? -side : side;
        if (reduceMotion.value) {
          translateX.value = withTiming(target, { duration: 0 });
        } else {
          translateX.value = withSpring(target, openSpringConfig(platform));
        }
        runOnJS(fireOpenChange)(true);
        runOnJS(fireTrigger)(t < 0 ? 'right' : 'left');
      } else {
        if (reduceMotion.value) {
          translateX.value = withTiming(0, { duration: 0 });
        } else {
          translateX.value = withSpring(0, closeSpringConfig(platform));
        }
        runOnJS(fireOpenChange)(false);
      }
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const close = useCallback(() => {
    if (reduceMotion.value) {
      translateX.value = withTiming(0, { duration: 0 });
    } else {
      translateX.value = withSpring(0, closeSpringConfig(platform));
    }
    fireOpenChange(false);
  }, [translateX, platform, fireOpenChange, reduceMotion]);

  // Keep closeRef up to date so the autoClose timer can call the latest close.
  useEffect(() => { closeRef.current = close; }, [close]);

  return {
    gestureHandler,
    animatedStyle,
    translateX: translateX as SharedValue<number>,
    isOpen: () => translateX.value !== 0,
    close,
  };
}

/** Worklet-safe duplicate of computeNextTranslation. Reanimated worklets can't call non-worklet functions. */
function clampHelperWorklet(raw: number, rightActionWidth: number, leftActionWidth: number): number {
  'worklet';
  if (raw < 0) {
    if (rightActionWidth <= 0) return 0;
    return clampWorklet(raw, rightActionWidth);
  }
  if (raw > 0) {
    if (leftActionWidth <= 0) return 0;
    return clampWorklet(raw, leftActionWidth);
  }
  return 0;
}

function clampWorklet(translation: number, actionZoneWidth: number): number {
  'worklet';
  const absT = Math.abs(translation);
  if (absT <= actionZoneWidth) return translation;
  const extra = absT - actionZoneWidth;
  const banded = actionZoneWidth + (extra * (1 - 1 / (1 + extra / 50)));
  return Math.sign(translation) * banded;
}
