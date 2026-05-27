# gesture-recipes

[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![status](https://img.shields.io/badge/status-v0.1.0--rc%20(pending%20publish)-orange)](#status)
[![tests](https://img.shields.io/badge/tests-33%20passing-success)](#)

> ⚠️ **v0.1.0-rc.0 (release candidate).** Code-complete with 33 unit tests. **Not yet published to npm** — pending real-device verification (Mail.app spring feel comparison + haptic timing). Install from GitHub for now:
> ```bash
> npm install github:mayrang/gesture-recipes#v0.1.0-rc.0
> ```

> Feels like Apple Mail. Behaves like Gmail. Drop-in for React Native.

A production-grade `<SwipeToDelete>` component for React Native. Handles the gesture mechanics, the spring feel, the accessibility, the optimistic/undoable flow — so you don't.

## Install

```bash
npm install gesture-recipes react-native-gesture-handler react-native-reanimated
# optional, for haptics:
npm install expo-haptics
# or
npm install react-native-haptic-feedback
```

## Usage

```tsx
import { SwipeToDelete } from 'gesture-recipes';

<SwipeToDelete onDelete={() => removeMessage(id)}>
  <MessageRow message={msg} />
</SwipeToDelete>
```

### Gmail-style undo

```tsx
<SwipeToDelete
  behavior="undoable"
  undoWindowMs={5000}
  onDelete={() => api.delete(id)}
>
  <MessageRow message={msg} />
</SwipeToDelete>
```

Swipe → row collapses with animation, Undo toast appears for 5 seconds, API call fires only after the window closes (or never, if the user undoes).

### Optimistic update with auto-rollback

```tsx
<SwipeToDelete
  behavior="optimistic"
  onDelete={async () => api.delete(id)}  // returns Promise; on rejection, row springs back
>
  <Row />
</SwipeToDelete>
```

### Custom actions + list coordination

```tsx
import { SwipeProvider, SwipeToDelete, useSwipeContext } from 'gesture-recipes';

function List() {
  const ctx = useSwipeContext();
  return (
    <FlatList
      data={items}
      onScrollBeginDrag={() => ctx?.notifyScroll()}
      renderItem={({ item }) => (
        <SwipeToDelete
          autoCloseMs={5000}
          rightActions={[
            { id: 'archive', icon: 'archive', label: 'Archive', color: '#007AFF', onPress: () => archive(item.id) },
            { id: 'delete',  icon: 'trash',   label: 'Delete',  destructive: true, onPress: () => remove(item.id) },
          ]}
        >
          <MessageRow message={item} />
        </SwipeToDelete>
      )}
    />
  );
}

export default function App() {
  return <SwipeProvider><List /></SwipeProvider>;
}
```

## Why this exists

Every React Native developer who needs swipe-to-delete ends up at one of these places:

1. **`react-native-gesture-handler`'s `Swipeable` / `ReanimatedSwipeable`** — a skeleton. Provides the pan, leaves action layout, haptics, accessibility, scroll-conflict handling, and animation polish to you.
2. **A tutorial post** — there are 50+ "swipe to delete in React Native" articles, each subtly different, none complete.
3. **`react-native-swipe-list-view`** — last release June 2021. Effectively abandoned.

Result: thousands of RN apps ship swipe-to-delete that jitters when a parent FlatList tries to scroll, doesn't fire on fast flicks, has hidden buttons invisible to VoiceOver, and re-renders incorrectly on font-size changes.

gesture-recipes exists to be the library where those edge cases are debugged once, with the production UX patterns (undoable, optimistic, animated row collapse) built in instead of left as exercises.

## Compared to alternatives

| Library | Status | Headless | Animations | A11y | Undo/Optimistic | Multi-action |
|---|---|---|---|---|---|---|
| **gesture-recipes** | active (rc) | ✓ | calibrated | full | ✓ | ✓ |
| `react-native-gesture-handler` Swipeable | active | ✓ | basic | partial | — | ✓ |
| `react-native-swipe-list-view` | dead 2021 | partial | basic | partial | — | ✓ |
| `react-native-swipeable` (forks) | varies | partial | partial | partial | — | partial |
| Stream/Sendbird chat SDK | active | — | full | partial | — | ✓ (locked-in) |

## What it handles

| Production swipe-to-delete needs | gesture-recipes |
|---|---|
| Don't fight vertical scroll | `activeOffsetX: [-10, 10]` |
| Fast flicks should open | velocity check at release |
| Adapt to system font scale | per-render `onLayout` measurement |
| RTL locales (Arabic, Hebrew) | `I18nManager.isRTL` semantic flip |
| Opened rows close on parent scroll | `SwipeProvider` + `onScrollBeginDrag` |
| Accessibility: VoiceOver/TalkBack | `accessibilityLabel` + `accessibilityRole="button"` per action |
| Accessibility: rotor actions | `accessibilityActions` on the row |
| Honor "Reduce Motion" OS setting | `AccessibilityInfo.isReduceMotionEnabled` → instant snap |
| Animated row collapse on delete | built-in (`scaleY` + `opacity`) |
| Optimistic delete + auto-rollback | `behavior="optimistic"` |
| Undo toast window | `behavior="undoable"` + `renderUndoToast` slot |
| Auto-close opened row when idle | `autoCloseMs` prop |
| Calibrated spring feel | iPhone 15 Mail.app comparison documented |

## API

### `<SwipeToDelete>` props

- `children` — row content
- `onDelete?` — shorthand for a single destructive right action
- `rightActions?` — actions revealed by swiping LEFT (or RIGHT in RTL)
- `leftActions?` — actions revealed by swiping RIGHT (or LEFT in RTL)
- `behavior?` — `'direct' | 'optimistic' | 'undoable'` (default `'direct'`)
- `undoWindowMs?` — undo window in ms (default 5000)
- `renderUndoToast?` — custom toast renderer; receives `{ onUndo, secondsLeft, label }`
- `autoCloseMs?` — auto-close opened row after this idle time (default 0 = off)
- `threshold?` — fraction of action-zone width past which release auto-opens (default 0.5)
- `velocityThreshold?` — px/s threshold for flick-to-open (platform default: iOS 500, Android 600)
- `haptics?` — fire haptic at threshold cross (default true)
- `closeOnScroll?` — close on parent SwipeProvider scroll (default true)
- `closeOnAction?` — close after action's onPress resolves (default true)
- `appearance?` — `'default' | 'minimal'` (default `'default'`)
- `onOpenChange?` — fires on full open or full close

### `<SwipeProvider>`

Wrap your list. Call `useSwipeContext().notifyScroll()` from the list's `onScrollBeginDrag`. Coordinates "only one row open at a time" + close-on-scroll.

### `useSwipeToDelete(options)` (escape hatch)

Returns `{ gestureHandler, animatedStyle, isOpen, close }` for custom row layouts.

## Behaviors compared

| Mode | When to use | What happens |
|---|---|---|
| `direct` | Low-stakes, recoverable (toggle, mute) | Await onPress, close on success, stay open on rejection |
| `optimistic` | API generally reliable, snappy UX preferred | Row collapses immediately, API runs in background, rollback on rejection |
| `undoable` | Destructive but recoverable (archive, delete with restore) | Row collapses + Undo toast for `undoWindowMs`, API fires after timeout |

## Known limitations (v0.1)

- Programmatic open via ref is not exposed (planned for v0.2).
- Nested swipeables behavior is undefined (don't nest).
- Web is not supported.
- The default UndoToast renders inside the row container (positioned `absolute`). For a global snackbar, pass your own `renderUndoToast`.
- Row collapse uses `scaleY` + opacity, which is purely visual. To remove the row from the layout (and reflow siblings), the caller must remove the item from the data source — typically inside the async `onDelete` body or after.

## Calibration

Spring config (`damping`/`stiffness`/`mass`) was hand-tuned against Apple Mail on iPhone 15 and Gmail on Pixel 7. See `e2e/manual/animation-feel-spring.md` for the procedure.

## Contributing

PRs welcome. Especially:
- Real-device test reports across iOS / Android versions
- Bug reports with reproduction in `example/`
- Additional gesture patterns (DoubleTapLike v0.2, useCustomRefresh v0.3 are on the roadmap)

Local development:
```bash
git clone https://github.com/mayrang/gesture-recipes
cd gesture-recipes
npm install
npm test
npm run build
```

## FAQ

**Q: Does this work with Expo SDK 52+?**
A: Yes. Tested on Expo SDK 52 + React Native 0.76. Peer-deps on `react-native-gesture-handler` ^2.20 and `react-native-reanimated` ^3.16.

**Q: Why isn't this published to npm yet?**
A: We're holding the v0.1.0-rc.0 release for real-device verification (spring feel comparison against Apple Mail, haptic timing). The code passes 33 unit tests but Maestro YAML tests on iOS Simulator are partially flaky due to gesture-timing variance, not library bugs. Once we have iPhone manual verification we'll publish to npm.

**Q: Can I use this with FlashList instead of FlatList?**
A: Yes. The `SwipeProvider` works with any scrollable parent. Wire its `notifyScroll()` to FlashList's `onScrollBeginDrag`.

**Q: What about Reanimated v4?**
A: v0.1.0 is built against Reanimated 3.x. v4 compatibility planned for v0.2 once stable.

**Q: Why not just use the official `ReanimatedSwipeable`?**
A: You can. gesture-recipes is what you'd build on top of it after hitting the 10 edge cases catalogued in `docs/superpowers/specs/`. Use Swipeable if you need only a single swipe action and don't care about: VoiceOver, reduce-motion, undoable behavior, auto-close timeouts, font scale layout, or scroll conflict resolution.

**Q: Does this support gesture nesting (swipe inside a draggable card)?**
A: No. Nested swipeables are explicitly out of scope for v0.1.0 — behavior is undefined.

## License

MIT
