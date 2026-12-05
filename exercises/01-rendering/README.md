# The rendering model

The one idea that everything else in React depends on:

> **Your component is a function. React calls it whenever it wants a fresh picture of the UI, and you return that picture.**

Angular keeps a long-lived class instance and patches the DOM when change detection notices a difference. React has no instance and no change detection. It re-runs your whole function, gets new JSX, and diffs that against the last result.

Most of what feels weird in React comes from this: hooks, stale closures, why mutating things does nothing, and why `useEffect` works the way it does. Get this module solid and the rest goes much faster.
