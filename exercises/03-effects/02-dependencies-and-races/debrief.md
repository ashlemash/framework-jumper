You just wrote `switchMap` by hand. That's why the React ecosystem reaches for TanStack Query: caching, dedupe, retries and race handling done properly.

- **`fetchUser` in the deps**: if a parent passes a new function every render (`fetchUser={(id) => api.get(id)}`), your effect re-runs every render. That's the identity problem behind `useCallback`, covered in module 5.
- Deriving "is this data for the current id?" (`data?.id === userId`) beats `setUser(null)` in the effect. One less render, and you can never show mismatched data.
- **StrictMode** fires this fetch twice in dev. With the `ignore` flag that's harmless. Without it you'd have had a bug in production too, which is the point of StrictMode.
