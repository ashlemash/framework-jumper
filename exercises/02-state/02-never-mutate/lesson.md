# Never mutate state

**Angular brain:** `this.items.push(x)` and the view updates, because default change detection checks everything. (With `OnPush` or signals you've already met this problem.)

**React:** `setItems(items)` after a `push` does **nothing**. React compares old and new with `Object.is`, sees the same array, and skips the render.

## Side by side

```ts
// Angular signals have the same rule:
this.items.update((list) => { list.push(x); return list }) // same ref → no notification
this.items.update((list) => [...list, x])                   // new ref → works
```

```tsx
// React
setItems([...items, newItem])                                         // add
setItems(items.filter((i) => i.id !== id))                            // remove
setItems(items.map((i) => (i.id === id ? { ...i, bought: !i.bought } : i))) // update one
```

## Why it's like this

React doesn't deep-watch anything. A setter is just "here's the new value". If it's the *same object*, React assumes nothing changed. That's cheap and predictable, but you have to produce new objects.

Mutating also does worse damage than a missed render:
- If the array came from props, **you just mutated your parent's data** behind its back.
- Anything that kept the old reference (memoised values, previous-render closures, "undo" history) now sees changed data.

Copy only the path you change. Unchanged items keep their identity, which is what makes `memo` cheap later.

**Cheat sheet:** avoid `push`, `splice`, `sort`, `reverse`, `obj.x = …`. Use spread, `map`, `filter`, `toSorted()`, `toReversed()`, `with()`. (Immer exists for deep updates; you won't need it often.)

## Your task

`ShoppingList` mutates everything. Make all three actions immutable:

1. **Add** works on screen by accident, but it mutates the `initialItems` prop. Stop that.
2. **Toggling** a checkbox does nothing visible. Fix it, and keep `N left to buy` correct.
3. **Remove** does nothing. Fix it.
