In React, **a new reference is how you say "this changed"**. That one rule makes the rest possible:

- **Cheap change detection.** `prev !== next` is O(1). React never deep-compares.
- **`memo`, `useMemo` and the React Compiler** all depend on the same thing: if a reference didn't change, the data didn't change.
- `useState(initialItems)` only reads the prop **once**, on mount. Later changes to `initialItems` are ignored. That's why the prop is named `initial…`: it's a seed, not a binding. Module 3 covers what to do when you *do* want to reset from props.
- Toggling with `toggle(id)` uses the *snapshot* `items`, which is fine for clicks. If an update might run after another queued update, use the updater form: `setItems((prev) => prev.map(…))`.
