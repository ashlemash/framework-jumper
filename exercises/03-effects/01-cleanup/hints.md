`setInterval` returns an id. Keep it in a `const` inside the effect, and **return** a function that calls `clearInterval(id)`.
---
Add a dependency array. The effect reads `intervalMs`, so that's the one dependency: `}, [intervalMs])`. (`setTicks` is stable and doesn't need listing.)
