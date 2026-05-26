# Manual scenario: Animation feel (spring damping)

**Cannot be automated.** Maestro can confirm geometry; it cannot judge "does this feel native."

## Setup
- Real iPhone 15 (or newer) running iOS 17+
- Real Pixel 7 (or newer) running Android 14+
- Apple Mail.app installed on the iPhone for side-by-side comparison

## Procedure
1. Open the example app, screen "01 — Vertical scroll during swipe."
2. Screen-record the iPhone (Settings → Control Center → Screen Recording).
3. Perform 5 swipes on different rows: 2 slow (1s each), 2 fast flicks, 1 medium.
4. Stop recording. Open Mail.app, perform the same 5 swipes, also recorded.
5. Repeat the entire procedure on the Pixel 7.

## Pass criteria
- iOS recording: gesture-recipes spring feels indistinguishable from Mail.app at normal playback. No visible bounce/jitter.
- Android recording: spring has slightly more snap (damping 22 vs iOS 25); subjectively pleasant.
- No frame drops visible in either recording.

## What failure looks like
- The row "sticks" near the open position then suddenly snaps.
- Bouncy overshoot beyond the action zone.
- Lag between finger lift and spring start.

If any of these appear, the spring damping/stiffness in `src/internal/animation.ts` is wrong.
Re-tune by adjusting one value at a time and re-recording.
