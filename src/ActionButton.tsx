import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import type { Action } from './types';

type Props = {
  action: Action;
  /** Animated value in [0, 1]; 0 = closed, 1 = fully revealed. */
  progress: SharedValue<number>;
  /** Width in pixels reserved for this button slot. */
  width: number;
  appearance: 'default' | 'minimal';
};

export function ActionButton({ action, progress, width, appearance }: Props) {
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scale: 0.6 + 0.4 * progress.value }],
  }));

  if (appearance === 'minimal' && action.render) {
    return (
      <Animated.View
        style={[styles.slot, { width }, animatedStyle]}
        accessibilityRole="button"
        accessibilityLabel={action.label ?? action.id}
      >
        {action.render(action)}
      </Animated.View>
    );
  }

  const bg = action.color ?? (action.destructive ? '#FF3B30' : '#8E8E93');
  return (
    <Animated.View style={[styles.slot, { width, backgroundColor: bg }, animatedStyle]}>
      <Pressable
        style={styles.pressable}
        onPress={() => action.onPress()}
        accessibilityRole="button"
        accessibilityLabel={action.label ?? action.id}
      >
        <View style={styles.inner}>
          {typeof action.icon === 'string' ? (
            <Text style={styles.iconText}>{glyphFor(action.icon)}</Text>
          ) : (
            action.icon
          )}
          {action.label ? <Text style={styles.label}>{action.label}</Text> : null}
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  slot: { height: '100%', justifyContent: 'center', alignItems: 'center' },
  pressable: { flex: 1, width: '100%', justifyContent: 'center', alignItems: 'center' },
  inner: { alignItems: 'center' },
  iconText: { fontSize: 22, color: '#FFFFFF' },
  label: { fontSize: 11, color: '#FFFFFF', marginTop: 4 },
});

/**
 * Built-in icon glyphs. We don't depend on a vector icon library — string icons
 * map to a small set of Unicode characters. For richer icons, consumers pass a
 * ReactNode.
 */
function glyphFor(name: string): string {
  switch (name) {
    case 'trash': return '\u{1F5D1}';
    case 'archive': return '\u{1F4E6}';
    case 'flag': return '\u{1F6A9}';
    case 'star': return '\u2605';
    case 'check': return '\u2713';
    default: return '\u2022';
  }
}
