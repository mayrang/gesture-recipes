import { describe, expect, it } from 'vitest';
import {
  clampToActionZone,
  rubberBand,
  shouldOpen,
  thresholdPosition,
} from '../geometry';

describe('clampToActionZone', () => {
  it('returns input when within bounds', () => {
    expect(clampToActionZone(50, 160)).toBe(50);
    expect(clampToActionZone(-50, 160)).toBe(-50);
  });

  it('rubber-bands beyond the action zone', () => {
    const result = clampToActionZone(-300, 160); // dragged 140px past
    expect(result).toBeLessThan(-160);
    expect(result).toBeGreaterThan(-300); // diminished
  });

  it('returns 0 for zero input', () => {
    expect(clampToActionZone(0, 160)).toBe(0);
  });
});

describe('rubberBand', () => {
  it('returns 0 for non-positive extra', () => {
    expect(rubberBand(0)).toBe(0);
    expect(rubberBand(-5)).toBe(0);
  });

  it('approaches but does not reach infinity', () => {
    const small = rubberBand(10);
    const large = rubberBand(1000);
    expect(small).toBeLessThan(large);
    expect(large).toBeLessThan(1000); // diminished
  });

  it('is monotonically increasing', () => {
    const a = rubberBand(50);
    const b = rubberBand(100);
    const c = rubberBand(200);
    expect(a).toBeLessThan(b);
    expect(b).toBeLessThan(c);
  });
});

describe('thresholdPosition', () => {
  it('multiplies action-zone width by threshold fraction', () => {
    expect(thresholdPosition(160, 0.5)).toBe(80);
    expect(thresholdPosition(200, 0.3)).toBe(60);
  });
});

describe('shouldOpen', () => {
  it('opens when displacement exceeds threshold position', () => {
    expect(shouldOpen({ translation: -85, velocity: 0, actionZoneWidth: 160, threshold: 0.5, velocityThreshold: 500 })).toBe(true);
    expect(shouldOpen({ translation: -75, velocity: 0, actionZoneWidth: 160, threshold: 0.5, velocityThreshold: 500 })).toBe(false);
  });

  it('opens on fast flick even at small displacement', () => {
    expect(shouldOpen({ translation: -30, velocity: -800, actionZoneWidth: 160, threshold: 0.5, velocityThreshold: 500 })).toBe(true);
  });

  it('does not open on slow drag near origin', () => {
    expect(shouldOpen({ translation: -5, velocity: -100, actionZoneWidth: 160, threshold: 0.5, velocityThreshold: 500 })).toBe(false);
  });

  it('honors swipe direction for sign of velocity', () => {
    // Swiping right (positive) on the LEFT side
    expect(shouldOpen({ translation: 85, velocity: 0, actionZoneWidth: 160, threshold: 0.5, velocityThreshold: 500 })).toBe(true);
    expect(shouldOpen({ translation: 30, velocity: 800, actionZoneWidth: 160, threshold: 0.5, velocityThreshold: 500 })).toBe(true);
  });
});
