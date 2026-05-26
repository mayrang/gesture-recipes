import React, { createContext, useCallback, useContext, useMemo, useRef } from 'react';
import type { SwipeProviderContextValue } from './types';

const SwipeContext = createContext<SwipeProviderContextValue | null>(null);

type Props = { children: React.ReactNode };

/**
 * Performance note: this Provider holds open-row close callbacks in a `useRef(new Set)`,
 * not React state. Adding/removing entries from the set does not trigger re-renders.
 * The context `value` object is memoized so consumers (rows) don't re-render when
 * other rows open/close. For a virtualized list of 1000+ rows this is critical.
 */

/**
 * Coordinates open-row behavior across a list:
 *  - Only one row open at a time (opening one row closes others).
 *  - On the parent list's onScrollBeginDrag, all open rows close.
 *
 * Wrap a list and call `useSwipeContext().notifyScroll()` from the scroll handler:
 *
 *   const ctx = useSwipeContext();
 *   <FlatList onScrollBeginDrag={() => ctx?.notifyScroll()} ... />
 */
export function SwipeProvider({ children }: Props) {
  const openRows = useRef(new Set<() => void>());

  const registerOpenRow = useCallback((close: () => void) => {
    openRows.current.add(close);
    return () => {
      openRows.current.delete(close);
    };
  }, []);

  const notifyOpen = useCallback((close: () => void) => {
    for (const otherClose of openRows.current) {
      if (otherClose !== close) otherClose();
    }
  }, []);

  const notifyScroll = useCallback(() => {
    for (const close of openRows.current) close();
  }, []);

  const value = useMemo<SwipeProviderContextValue>(
    () => ({ registerOpenRow, notifyOpen, notifyScroll }),
    [registerOpenRow, notifyOpen, notifyScroll],
  );

  return <SwipeContext.Provider value={value}>{children}</SwipeContext.Provider>;
}

export function useSwipeContext(): SwipeProviderContextValue | null {
  return useContext(SwipeContext);
}
