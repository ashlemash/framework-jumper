# Every render is a fresh function call

**Angular brain:** `count = 0` is a class field. A click handler does `this.count++`, Zone.js notices, change detection runs, and the view updates.

**React:** there's no instance to keep `count` on. Your function runs again for every render, so a local `let count = 0` starts from 0 every time. Changing a local variable also doesn't tell React anything.

## Side by side

```ts
// Angular: the field lives on the instance, which outlives each check
export class CounterComponent {
  count = 0
  increment() { this.count++ }
}
```

```tsx
// React: state lives inside React, attached to this spot in the tree
function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```

## The model

1. React calls `Counter()`. `useState(0)` returns `[0, setter]`. You return JSX.
2. Click. `setCount(1)` **schedules a re-render** with the new value.
3. React calls `Counter()` **again**. This time `useState(0)` returns `[1, setter]`, because the `0` is only the *initial* value. The returned JSX now says 1.

`useState` is like a field on an instance you never see. React keeps it for you, attached to *where* this component sits in the tree.

**Derived values are just `const`s.** No `computed()` needed: `const double = count * 2` is recalculated on every call, which is exactly when it can change.

**Hooks rule:** call `useState` (and every `useX`) at the top level of the component, never inside `if`s or loops. React matches hooks to their state by **call order**.

## Your task

`Counter` in `exercise.tsx` is a literal port of the Angular version, and it doesn't work. Fix it:

1. Make **Increment** actually increment `Count: N`.
2. Show `Double: N` (count × 2).
3. Add a **Reset** button that sets it back to 0.
