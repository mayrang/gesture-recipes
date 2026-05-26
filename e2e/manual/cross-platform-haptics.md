# Manual scenario: Haptic feedback timing

**Why manual:** Maestro has no haptic instrumentation.

## Setup
- Real iPhone (any with Taptic Engine, i.e., iPhone 7+)
- Real Android with vibration motor
- `expo-haptics` installed in the example app (already in package.json)

## Procedure (per device)
1. Open screen "01 — Vertical scroll during swipe."
2. Slowly drag a row left. The instant the row passes the halfway mark of the action zone, a light haptic should fire — exactly once per cross.
3. Slowly drag back and forth across that halfway mark 5 times. You should feel exactly 5 light haptics, one per outward cross. Inward crosses do not haptic.
4. Fast-flick a row. One haptic should fire during the flick (when the threshold is crossed mid-motion).

## Pass criteria
- iOS: light impact, comparable to opening Control Center pull.
- Android: contextClick-equivalent (short crisp pulse).
- No double-haptic on a single cross. No haptic on inward (returning) cross.

## Failure modes to look for
- Haptic spams (multiple times per cross): the debounce SharedValue isn't being reset properly in `useSwipeToDelete.ts`.
- No haptic: either `haptics` prop is false, or neither expo-haptics nor react-native-haptic-feedback is installed.
