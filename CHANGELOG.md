# Changelog

## 0.1.0-rc.0 — 2026-05-26

Initial release candidate.

- `<SwipeToDelete>` component with revealable left/right actions
- `useSwipeToDelete` hook escape hatch
- `<SwipeProvider>` for one-row-open + close-on-scroll coordination
- Animation polish: platform-calibrated springs, rubber-band overscroll, threshold haptics
- 5 of the 6 catalogued AI-failure modes addressed; RTL deferred to v0.2

### Known limitations
- RTL locales (deferred to v0.2)
- Programmatic `ref.current.open()` (deferred to v0.2)
- Nested swipeables (deferred)
- Web (no plans)
