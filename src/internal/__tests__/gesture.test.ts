import { describe, expect, it, vi } from 'vitest';
import { buildSwipeGesture } from '../gesture';

describe('buildSwipeGesture', () => {
  it('sets activeOffsetX to ±10 so vertical scroll wins below that', () => {
    const g = buildSwipeGesture({
      onUpdate: () => {},
      onEnd: () => {},
      onBegin: () => {},
    });
    // Our PanBuilder mock stores last config under `.config`.
    expect((g as any).config.activeOffsetX).toEqual([-10, 10]);
  });

  it('sets failOffsetY so vertical drags abandon the swipe', () => {
    const g = buildSwipeGesture({
      onUpdate: () => {},
      onEnd: () => {},
      onBegin: () => {},
    });
    expect((g as any).config.failOffsetY).toEqual([-12, 12]);
  });

  it('wires onUpdate, onEnd, onBegin callbacks', () => {
    const onUpdate = vi.fn();
    const onEnd = vi.fn();
    const onBegin = vi.fn();
    const g = buildSwipeGesture({ onUpdate, onEnd, onBegin });
    expect((g as any).config.onUpdate).toBe(onUpdate);
    expect((g as any).config.onEnd).toBe(onEnd);
    expect((g as any).config.onBegin).toBe(onBegin);
  });

  it('respects enabled=false', () => {
    const g = buildSwipeGesture({
      onUpdate: () => {},
      onEnd: () => {},
      onBegin: () => {},
      enabled: false,
    });
    expect((g as any).config.enabled).toBe(false);
  });
});
