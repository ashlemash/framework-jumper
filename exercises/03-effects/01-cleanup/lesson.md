# Effects and cleanup

**Angular brain:** start an interval in `ngOnInit`, clear it in `ngOnDestroy` (or `DestroyRef.onDestroy`, or `takeUntilDestroyed()`).

**React:** one `useEffect` does both. The function you **return** is the cleanup. React calls it before the effect re-runs *and* on unmount.

## Side by side

```ts
// Angular
ngOnInit()    { this.id = setInterval(() => this.ticks.update((t) => t + 1), 1000) }
ngOnDestroy() { clearInterval(this.id) }
```

```tsx
// React
useEffect(() => {
  const id = setInterval(() => setTicks((t) => t + 1), intervalMs)
  return () => clearInterval(id) // cleanup
}, [intervalMs])                   // re-sync when this changes
```

## The dependency array

| You write | It runs |
| --- | --- |
| `useEffect(fn)` | after **every** render (rarely what you want) |
| `useEffect(fn, [])` | after mount; cleanup on unmount |
| `useEffect(fn, [a, b])` | after mount, and again whenever `a` or `b` changed (cleanup runs first) |

The array isn't something you choose to optimise. It must list **every reactive value the effect reads**: props, state, and anything derived from them. The `react-hooks/exhaustive-deps` lint rule enforces this. Read it as "these are the inputs to this sync" and not as "run when X changes".

## StrictMode runs effects twice in dev

In development under `<StrictMode>`, React deliberately mounts, unmounts and remounts every component, so every effect runs **setup → cleanup → setup**. That surfaces missing cleanups immediately. If your effect breaks when run twice, the bug is in your effect, not in StrictMode.

## Your task

`Ticker` has no dependency array and no cleanup. Each render starts **another** interval, so it speeds up, and the intervals leak after unmount. Fix it so that:

1. It ticks once per `intervalMs`, with exactly one active timer.
2. Unmounting clears the timer.
3. Changing `intervalMs` replaces the timer instead of adding a second.
4. It behaves correctly under `<StrictMode>`.
