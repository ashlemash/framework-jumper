Most of React follows from this exercise: **the function re-runs, and state persists only because React stores it for you.**

- **Why not keep the `let`?** Because `Counter()` is called again from scratch, so `let count = 0` runs again. Mutating it also doesn't schedule a render. There's no Zone.js watching.
- `const double = count * 2` is your new `computed()`. It's recalculated on every render, which costs basically nothing. Reach for `useMemo` only when a calculation is actually expensive (module 5).
- In the last test, each `<Counter />` got **its own** state. State belongs to a *position in the tree*, not to the function. Same function, two positions, two counts.
- If you know Angular signals, `useState` is close to `signal()`. The difference: reading a signal gives the live value, while reading `count` gives **this render's snapshot**. That's the next module.
