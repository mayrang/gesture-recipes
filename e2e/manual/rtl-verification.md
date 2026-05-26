# Manual scenario: RTL semantics

**Why manual:** Maestro can simulate RTL only superficially (toggle button + one swipe). Verifying that the gesture semantics are correctly flipped across all action types requires hand-driving Arabic/Hebrew layouts.

## Setup
- iOS Simulator or real device set to a RTL locale (Settings → General → Language & Region → add Arabic or Hebrew).
- Example app installed.

## Procedure
1. Launch the example app with the device in Arabic locale.
2. Navigate to screen "01 — Vertical scroll during swipe."
3. **Verify the layout flip:**
   - The hint text reads right-to-left.
   - `rightActions` (`onDelete` shorthand) should appear on the LEFT edge, NOT the right.
4. **Verify the swipe direction flip:**
   - Swipe a row to the RIGHT (toward the leading edge in RTL = physical right).
   - The delete action zone should reveal on the LEFT.
5. **Verify tap behavior:**
   - Tap the revealed delete action — row should animate closed and remove.

## Pass criteria
- Delete action visible on LEFT side after swiping RIGHT.
- Same gesture feel (velocity threshold, rubber-band) as LTR.
- Tap on revealed action works identically.

## Failure modes
- Actions appear on the WRONG side: the component is not honoring `I18nManager.isRTL`.
- Swipe LEFT reveals actions on the right (LTR behavior): same — fix the swap.
- Layout flips but gesture interpretation doesn't (or vice versa): the component and hook are out of sync.
