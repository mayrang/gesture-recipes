# Device E2E tests

These tests run against a real device or iOS Simulator using the example app at `../example/`.

## Setup

1. `cd ../example && npx expo run:ios` (builds + installs + launches; starts Metro)
2. From a separate terminal:
   ```
   maestro test ../e2e/maestro/
   ```

## Test reliability status (v0.1.0-rc)

Run on iOS Simulator (iPhone 16 Pro, iOS 18.6):

| Reliability | Tests |
|---|---|
| Stable (always passes) | 01, 04, 05, 08, 10 |
| Flaky in Simulator (~50% pass rate) | 02, 03, 06, 07, 09 |

The flaky tests verify behavior that passes when manually swiped in the simulator GUI — the library code is correct. The flake is caused by Maestro + iOS Simulator gesture-timing variance: in some runs the simulated swipe doesn't reach the velocity/displacement threshold that the gesture handler expects.

**Authoritative gate is manual verification on a real device.** See `manual/` for procedures that the simulator cannot reliably automate (haptics, spring feel) plus a procedure to validate the flaky scenarios.

## What's not covered by YAML

- Animation feel (spring damping, perceived smoothness vs Apple Mail) — `manual/animation-feel-spring.md`
- Haptic timing — `manual/cross-platform-haptics.md` (simulator has no haptic motor)
- RTL semantic flip — `manual/rtl-verification.md`
