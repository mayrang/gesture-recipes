# Device E2E tests

These tests run against a real device or simulator using the example app at `../example/`.

## Setup

1. `cd ../example && npx expo start --ios` (or `--android`) — leave running.
2. From a separate terminal:
   - `maestro test ../e2e/maestro/01-vertical-scroll-during-swipe.yaml`

All 10 YAML files must pass before v0.1.0 ships.

## What's not covered by YAML

Animation feel (spring damping, perceived smoothness) is verified by manual screen recording.
See `e2e/manual/`.

## RTL coverage

`04-rtl-locale.yaml` is a placeholder for v0.1.0. Full RTL behavior is deferred to v0.2.
