import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  onUndo: () => void;
  secondsLeft: number;
  label?: string;
};

/**
 * Minimal default toast for `behavior="undoable"`. Renders as a positioned
 * View above the row. For richer toasts, pass `renderUndoToast` to
 * <SwipeToDelete> and bring your own toast lib.
 */
export function UndoToast({ onUndo, secondsLeft, label }: Props) {
  return (
    <View style={styles.toast} accessibilityRole="alert" accessibilityLiveRegion="polite">
      <Text style={styles.text}>{label ? `${label} · ${secondsLeft}s` : `Deleted · ${secondsLeft}s`}</Text>
      <Pressable onPress={onUndo} accessibilityRole="button" accessibilityLabel="Undo">
        <Text style={styles.undo}>Undo</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    backgroundColor: '#1c1c1e',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  text: { color: '#fff', fontSize: 14 },
  undo: { color: '#0a84ff', fontSize: 15, fontWeight: '600' },
});
