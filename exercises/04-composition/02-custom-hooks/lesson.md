# Custom hooks are not services

**Angular brain:** reusable stateful logic goes in an `@Injectable()` service. `providedIn: 'root'` makes it a singleton, so every injector gets **the same instance**.

**React:** reusable stateful logic goes in a **custom hook**, a function whose name starts with `use` and that calls other hooks. **Every call gets its own state.** It isn't a singleton.

## Side by side

```ts
// Angular
@Injectable({ providedIn: 'root' })
export class ToggleService {
  on = signal(false)
  toggle() { this.on.update((v) => !v) }
}
// two components inject it → they share `on`
```

```tsx
// React
export function useToggle(initial = false) {
  const [on, setOn] = useState(initial)
  const toggle = () => setOn((v) => !v)
  return [on, toggle] as const
}
// two components call it → two independent states
```

A custom hook is **copy-pasting its body into the component that calls it**. That's the whole mechanism. The state belongs to the calling component's spot in the tree.

## Rules (the same as for all hooks)

- The name starts with `use`. The linter and React's tooling rely on that.
- Call hooks at the top level only, never inside conditions or loops.
- Hooks can call hooks. That's how you compose them.

## Lazy initial state

```tsx
useState(readFromStorage())        // ❌ reads storage on EVERY render, then ignores the result
useState(() => readFromStorage())  // ✅ the function only runs on the first render
```

## Your task

1. `useToggle(initial = false)` → `[on, toggle]`.
2. `useLocalStorage<T>(key, initial)` → `[value, setValue]`, like `useState` but persisted as JSON:
   - Read the stored value **once** (lazy init). Fall back to `initial` if missing or unparseable.
   - `setValue` accepts a value **or** an updater function, like a real setter, and writes to storage.
3. Refactor `ThemeToggle` to use your hooks. It's not tested beyond "still works", but it's the point of the exercise.
