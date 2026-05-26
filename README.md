# gesture-recipes

> Production-grade React Native gesture patterns with the edge cases debugged once.

## Why

If you've searched "react native swipe to delete" recently, you've found:
- `react-native-gesture-handler`'s `Swipeable` (a skeleton; you build the rest)
- 50+ blog posts (each subtly different)
- `react-native-swipe-list-view` (last release 2021)
- AI-generated code (works in 80% of cases; subtly wrong in 5 specific ways)

`gesture-recipes` is the library where those 5 ways are debugged once.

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

<SwipeToDelete onDelete={() => deleteMessage(id)}>
  <MessageRow message={msg} />
</SwipeToDelete>
```

### With multiple actions and list-level coordination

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

## What's actually different

| The 5 things AI-generated swipe code typically gets wrong | How `gesture-recipes` handles it |
|---|---|
| Fights vertical scroll | `activeOffsetX: [-10, 10]` |
| Sticky on fast flicks | Velocity check at release: `\|vx\| > 500` opens |
| Breaks at 130% font scale | Action-zone width measured per render |
| Open rows during scroll | `SwipeProvider` + `onScrollBeginDrag` |
| Inaccessible hidden buttons | `accessibilityLabel` + `accessibilityRole="button"` per action |

## API

See [the design spec](./docs/superpowers/specs/2026-05-26-v0.1.0-swipe-to-delete-design.md) for the full prop reference.

## Status

v0.1.0-rc. iOS + Android tested via Maestro on simulator + real device.
Web unsupported. Reanimated 3.x required.

## Known limitations (v0.1)

- **RTL locales not yet fully supported.** Swipe direction is interpreted geometrically (negative translationX always reveals right-side actions). Proper RTL handling — flipping `leftActions` / `rightActions` semantics based on `I18nManager.isRTL` — is planned for v0.2.
- **Programmatic open via ref is not exposed.** Use the hook escape hatch if you need this; `<SwipeToDelete>`-via-ref is planned for v0.2.
- **Nested swipeables behavior is undefined.** Don't put a `<SwipeToDelete>` inside another swipeable card. Deferred.
- **No web support.** Native iOS + Android only.

## License

MIT
