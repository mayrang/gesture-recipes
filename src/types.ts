import type { ReactNode } from 'react';

export type Action = {
  /** Stable id; must be unique within an actions array. */
  id: string;
  /** Icon name (resolved to built-in glyph) or a custom ReactNode. */
  icon?: string | ReactNode;
  /** Background color. Defaults to a neutral grey; destructive overrides to red. */
  color?: string;
  /** Visible label below icon AND accessibility label. Required for VoiceOver. */
  label?: string;
  /** Press handler. May be async; the row waits for it to resolve before closing. */
  onPress: () => void | Promise<void>;
  /** If true, action turns red and (future) prompts confirmation. */
  destructive?: boolean;
  /** Used when appearance="minimal"; bypasses the default button shell. */
  render?: (action: Action) => ReactNode;
};

export type SwipeToDeleteProps = {
  children: ReactNode;
  /** Shorthand for a single right action with id 'delete' and destructive=true. Exclusive with rightActions. */
  onDelete?: () => void;
  /** Up to 3 actions revealed by swiping LEFT. */
  rightActions?: Action[];
  /** Up to 3 actions revealed by swiping RIGHT. */
  leftActions?: Action[];
  /** Fraction of action-zone width past which release auto-opens. Default 0.5. */
  threshold?: number;
  /** px/sec; flicks above this auto-open even below displacement threshold. Default per-platform. */
  velocityThreshold?: number;
  /** Fire haptic at threshold crossing. Default true. */
  haptics?: boolean;
  /** Close when parent SwipeProvider's onScrollBeginDrag fires. Default true. */
  closeOnScroll?: boolean;
  /** Animate closed after the action's onPress resolves. Default true. */
  closeOnAction?: boolean;
  /** 'default' ships a styled button. 'minimal' uses each Action.render. Default 'default'. */
  appearance?: 'default' | 'minimal';
  /** Fired when fully open or fully closed (transient states omitted). */
  onOpenChange?: (open: boolean) => void;
  /** When > 0, opened row auto-closes after this many ms of inactivity. Default 0 (off). */
  autoCloseMs?: number;
};

export type UseSwipeToDeleteOptions = {
  /** Total width of the visible action zone in pixels. Required because the hook does not measure. */
  rightActionWidth?: number;
  leftActionWidth?: number;
  threshold?: number;
  velocityThreshold?: number;
  haptics?: boolean;
  onTrigger?: (side: 'left' | 'right') => void;
  onOpenChange?: (open: boolean) => void;
  autoCloseMs?: number;
};

export type SwipeProviderContextValue = {
  registerOpenRow: (close: () => void) => () => void;
  notifyOpen: (close: () => void) => void;
  notifyScroll: () => void;
};
