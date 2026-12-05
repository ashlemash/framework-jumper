**Snapshot semantics** are behind most "why is my state stale?" bugs in React. Once you think "this render's values are constants", most of those bugs become obvious.

- **When to use the updater form `setX(prev => …)`:** whenever the new value depends on the old one *and* there could be more than one update before the next render. That means multiple sets in a row, or async code like timers, promises and subscriptions. It's a sensible default for counters and toggles.
- **When to use `setX(value)`:** when you're replacing the value outright (`setQuery(e.target.value)`, `setScore(0)`).
- Calling the parent *alongside* setting state, as you did here, is the right way to notify. In module 3 you'll see the wrong way: "watch my state with an effect and notify from there".
