# Stale closures

**Angular brain:** a handler reads `this.message` and always gets the current value, because `this` is one long-lived object.

**React:** every render creates **new** functions that close over **that render's** values. A function created during render #1 sees render #1's `message` forever. Store it somewhere long-lived, like an interval or a `window` listener registered once, and it goes stale.

## The bug, minimal

```tsx
const [message, setMessage] = useState('')

useEffect(() => {
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter') onSend(message) // ← `message` from the FIRST render: ''
  }
  window.addEventListener('keydown', onKey)
  return () => window.removeEventListener('keydown', onKey)
}, []) // registered once, so the closure is never refreshed
```

## Three fixes, in order of preference

1. **Updater functions**, when you only need the previous *state*: `setSeconds((s) => s + 1)` doesn't read the closure at all.
2. **List the dependency**: `[message, onSend]`. Correct, but the listener is torn down and re-added on every keystroke. Fine for cheap things, wasteful or wrong for sockets and connections.
3. **`useEffectEvent`** (React 19.2+): for logic that should *read* the latest values without being a *reason to re-sync*.

```tsx
const onShortcut = useEffectEvent((e: KeyboardEvent) => {
  if (e.key === 'Enter') onSend(message) // always the latest message & onSend
})

useEffect(() => {
  const handler = (e: KeyboardEvent) => onShortcut(e)
  window.addEventListener('keydown', handler)
  return () => window.removeEventListener('keydown', handler)
}, []) // subscribe once. Effect Events don't go in deps.
```

How to think about it: the **effect** is the subscription (reactive, re-syncs when deps change). The **effect event** is what you do when something fires (not reactive, always reads fresh values). It's like `withLatestFrom` in RxJS.

## Your task

`ChatBox` has two stale-closure bugs:

1. `Open for Ns` sticks at 1. Fix it with an updater, not by adding deps.
2. **Ctrl/⌘+Enter** anywhere on the page should send the current message, but it sends `''`. Fix it with `useEffectEvent` so the `keydown` listener is still registered **once**, and the shortcut also uses the latest `onSend` prop.
