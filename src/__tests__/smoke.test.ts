import { describe, expect, it } from 'vitest';
import { Platform } from 'react-native';

describe('vitest harness', () => {
  it('mocks Platform.OS', () => {
    expect(Platform.OS).toBe('ios');
  });

  it('mocks Platform.select', () => {
    expect(Platform.select({ ios: 1, android: 2 })).toBe(1);
  });
});
