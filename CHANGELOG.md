# Changelog

## 0.1.0-rc.0 — 2026-05-26

Initial release candidate.

### Core
- `<SwipeToDelete>` component with revealable left/right actions
- `useSwipeToDelete` hook escape hatch
- `<SwipeProvider>` for one-row-open + close-on-scroll coordination
- Animation polish: platform-calibrated springs, rubber-band overscroll, threshold haptics
- 6 catalogued production correctness rules

### Production UX
- `behavior` prop: `direct | optimistic | undoable`
- `UndoToast` default + `renderUndoToast` slot for custom toast libs
- `animateOut` row collapse (scaleY + opacity)
- `autoCloseMs` idle timeout
- `AccessibilityInfo.isReduceMotionEnabled()` honored — instant snap when set
- `accessibilityActions` on the row for VoiceOver/TalkBack rotor

### Known limitations
- Programmatic `ref.current.open()` (deferred to v0.2)
- Nested swipeables (deferred)
- Web (no plans)
