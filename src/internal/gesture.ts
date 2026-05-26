import { Gesture } from 'react-native-gesture-handler';

export type GestureEventPayload = {
  translationX: number;
  velocityX: number;
};

export type BuildSwipeGestureOptions = {
  onBegin: () => void;
  onUpdate: (e: GestureEventPayload) => void;
  onEnd: (e: GestureEventPayload) => void;
  enabled?: boolean;
};

/**
 * Build the PanGesture for a swipeable row. The exact `activeOffsetX` and
 * `failOffsetY` values are correctness-critical (see spec §4.3 rule 1):
 *  - activeOffsetX ±10 lets the parent ScrollView win when the user is scrolling vertically
 *  - failOffsetY ±12 explicitly defeats the gesture once vertical motion dominates
 */
export function buildSwipeGesture(
  opts: BuildSwipeGestureOptions,
): ReturnType<typeof Gesture.Pan> {
  const g = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-12, 12])
    .onBegin(opts.onBegin)
    .onUpdate(opts.onUpdate)
    .onEnd(opts.onEnd);
  if (opts.enabled === false) {
    g.enabled(false);
  }
  return g;
}
