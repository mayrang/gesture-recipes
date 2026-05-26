/** Rubber-band diminishing return for drag past the action zone. */
export function rubberBand(extra: number): number {
  if (extra <= 0) return 0;
  return extra * (1 - 1 / (1 + extra / 50));
}

/**
 * Clamp a raw translation to within ±actionZoneWidth, applying rubber-band beyond.
 * Sign is preserved: negative input → negative output.
 */
export function clampToActionZone(translation: number, actionZoneWidth: number): number {
  if (actionZoneWidth <= 0) return 0;
  const absT = Math.abs(translation);
  if (absT <= actionZoneWidth) return translation;
  const extra = absT - actionZoneWidth;
  const banded = actionZoneWidth + rubberBand(extra);
  return Math.sign(translation) * banded;
}

/** Position at which release should auto-open. */
export function thresholdPosition(actionZoneWidth: number, threshold: number): number {
  return actionZoneWidth * threshold;
}

export type ShouldOpenInput = {
  translation: number;
  velocity: number;
  actionZoneWidth: number;
  threshold: number;
  velocityThreshold: number;
};

/**
 * Returns true if, on gesture release, the row should snap open rather than closed.
 * Two independent conditions: (a) displacement past the threshold position OR
 * (b) velocity above the velocity threshold in the swipe direction.
 */
export function shouldOpen(i: ShouldOpenInput): boolean {
  const absT = Math.abs(i.translation);
  const thresholdPx = thresholdPosition(i.actionZoneWidth, i.threshold);
  if (absT >= thresholdPx) return true;
  // Velocity must be in the same direction as the translation to count as "continuing".
  if (Math.sign(i.velocity) === Math.sign(i.translation) && Math.abs(i.velocity) > i.velocityThreshold) {
    return true;
  }
  return false;
}
