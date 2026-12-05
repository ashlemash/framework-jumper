Removing state and effects fixed the bugs *and* made the code shorter. That happens a lot in React.

- The render-count test shows the cost of the effect version: the keystroke render, then the `setFiltered` render, then the `setCount` render, one of them showing stale data. Derived values cost **one** render.
- **`useMemo` is not `computed()`.** `computed()` is about reactivity: it tracks what it reads. `useMemo` is purely a **cache** with dependencies you list yourself. Reactivity in React comes from re-running the function. Use `useMemo` only when a profiler tells you to, or for referential stability (module 5). The React Compiler can do much of this automatically.
- Good warning sign: **`useEffect` that only calls `setState` based on other props/state** is nearly always derived state in disguise.
