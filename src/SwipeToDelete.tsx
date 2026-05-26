import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { I18nManager, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated, { useDerivedValue } from 'react-native-reanimated';
import { ActionButton } from './ActionButton';
import { SwipeProvider, useSwipeContext } from './SwipeProvider';
import { useSwipeToDelete } from './useSwipeToDelete';
import type { Action, SwipeToDeleteProps } from './types';

const PER_ACTION_WIDTH = 80;

export function SwipeToDelete(props: SwipeToDeleteProps) {
  const {
    children,
    onDelete,
    rightActions: rightActionsProp,
    leftActions = [],
    threshold = 0.5,
    velocityThreshold,
    haptics = true,
    closeOnScroll = true,
    closeOnAction = true,
    appearance = 'default',
    onOpenChange,
    autoCloseMs,
  } = props;

  const rightActions: Action[] = useMemo(() => {
    if (rightActionsProp && rightActionsProp.length > 0) return rightActionsProp;
    if (onDelete) return [{ id: 'delete', label: 'Delete', destructive: true, icon: 'trash', onPress: onDelete }];
    return [];
  }, [rightActionsProp, onDelete]);

  validateActionIds(rightActions, 'rightActions');
  validateActionIds(leftActions, 'leftActions');

  const isRTL = I18nManager.isRTL;
  // In RTL, "rightActions" are semantically trailing — they should be revealed by swiping RIGHT
  // (toward the physical leading edge). We map to physical zones here so the hook stays locale-agnostic.
  const negativeSwipeActions = isRTL ? leftActions : rightActions;  // revealed by swiping LEFT (negative translateX)
  const positiveSwipeActions = isRTL ? rightActions : leftActions;  // revealed by swiping RIGHT (positive translateX)

  const [rightMeasured, setRightMeasured] = useState(negativeSwipeActions.length * PER_ACTION_WIDTH);
  const [leftMeasured, setLeftMeasured] = useState(positiveSwipeActions.length * PER_ACTION_WIDTH);

  const onRightLayout = useCallback((e: LayoutChangeEvent) => {
    setRightMeasured(e.nativeEvent.layout.width);
  }, []);

  const onLeftLayout = useCallback((e: LayoutChangeEvent) => {
    setLeftMeasured(e.nativeEvent.layout.width);
  }, []);

  const ctx = useSwipeContext();
  const closeRef = useRef<() => void>(() => {});

  const handleOpenChange = useCallback((open: boolean) => {
    onOpenChange?.(open);
    if (open && ctx) ctx.notifyOpen(closeRef.current);
  }, [ctx, onOpenChange]);

  const { gestureHandler, animatedStyle, translateX, close } = useSwipeToDelete({
    rightActionWidth: rightMeasured,
    leftActionWidth: leftMeasured,
    threshold,
    velocityThreshold,
    haptics,
    onOpenChange: handleOpenChange,
    autoCloseMs,
  });

  // Keep closeRef pointing at the latest close (it changes only when platform changes, but be safe).
  useEffect(() => { closeRef.current = close; }, [close]);

  // Register with SwipeProvider so it can close us from notifyOpen / notifyScroll.
  useEffect(() => {
    if (!ctx || !closeOnScroll) return;
    return ctx.registerOpenRow(() => closeRef.current());
  }, [ctx, closeOnScroll]);

  // Per-side progress drives ActionButton reveal animations.
  const rightProgress = useDerivedValue(() => {
    if (rightMeasured <= 0) return 0;
    const t = translateX.value;
    if (t >= 0) return 0;
    return Math.min(1, -t / rightMeasured);
  });
  const leftProgress = useDerivedValue(() => {
    if (leftMeasured <= 0) return 0;
    const t = translateX.value;
    if (t <= 0) return 0;
    return Math.min(1, t / leftMeasured);
  });

  const wrapPress = useCallback(
    (action: Action): Action => ({
      ...action,
      onPress: async () => {
        try {
          await action.onPress();
        } finally {
          if (closeOnAction) close();
        }
      },
    }),
    [closeOnAction, close],
  );

  return (
    <View style={styles.container}>
      {/* Right physical zone: revealed by swiping LEFT (negative translateX). In RTL this shows leftActions. */}
      {negativeSwipeActions.length > 0 && (
        <View style={styles.rightZone} onLayout={onRightLayout}>
          {negativeSwipeActions.map((a) => (
            <ActionButton
              key={a.id}
              action={wrapPress(a)}
              progress={rightProgress}
              width={PER_ACTION_WIDTH}
              appearance={appearance}
            />
          ))}
        </View>
      )}
      {/* Left physical zone: revealed by swiping RIGHT (positive translateX). In RTL this shows rightActions. */}
      {positiveSwipeActions.length > 0 && (
        <View style={styles.leftZone} onLayout={onLeftLayout}>
          {positiveSwipeActions.map((a) => (
            <ActionButton
              key={a.id}
              action={wrapPress(a)}
              progress={leftProgress}
              width={PER_ACTION_WIDTH}
              appearance={appearance}
            />
          ))}
        </View>
      )}
      <GestureDetector gesture={gestureHandler}>
        <Animated.View
          style={[styles.row, animatedStyle]}
          accessibilityActions={[
            ...rightActions.map((a) => ({ name: a.id, label: a.label ?? a.id })),
            ...leftActions.map((a) => ({ name: a.id, label: a.label ?? a.id })),
          ]}
          onAccessibilityAction={(e) => {
            const allActions = [...rightActions, ...leftActions];
            const action = allActions.find((a) => a.id === e.nativeEvent.actionName);
            action?.onPress();
          }}
        >
          {children}
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

export { SwipeProvider };

function validateActionIds(actions: Action[], label: string): void {
  if (process.env.NODE_ENV === 'production') return;
  const ids = new Set<string>();
  for (const a of actions) {
    if (ids.has(a.id)) {
      console.warn(`[gesture-recipes] Duplicate action id "${a.id}" in ${label}.`);
    }
    ids.add(a.id);
  }
}

const styles = StyleSheet.create({
  container: { position: 'relative', overflow: 'hidden' },
  row: { backgroundColor: 'transparent' },
  rightZone: { position: 'absolute', right: 0, top: 0, bottom: 0, flexDirection: 'row' },
  leftZone: { position: 'absolute', left: 0, top: 0, bottom: 0, flexDirection: 'row' },
});
