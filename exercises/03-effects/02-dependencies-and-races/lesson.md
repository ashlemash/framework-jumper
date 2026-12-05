# Dependencies and race conditions

**Angular brain:** load the user in `ngOnInit`. If the id comes from the route, `route.paramMap.pipe(switchMap((p) => http.get(…)))`, and `switchMap` cancels stale requests for you.

**React:** an effect that fetches has to (1) list `userId` as a dependency so it re-runs, and (2) do the `switchMap` part **by hand**: ignore the response from a request that's no longer current.

## Side by side

```ts
// Angular + RxJS
user$ = toObservable(this.userId).pipe(switchMap((id) => this.api.getUser(id)))
```

```tsx
// React
useEffect(() => {
  let ignore = false
  fetchUser(userId).then((u) => {
    if (!ignore) setUser(u)
  })
  return () => {
    ignore = true // "unsubscribe": this response is stale now
  }
}, [userId, fetchUser])
```

## Why `[]` is a bug here

`useEffect(fn, [])` means "sync once, with whatever `userId` was on the first render". When the parent passes `userId={2}`, nothing happens and you keep showing user 1. **An empty array is a claim that the effect reads no reactive values.** Here that claim is false.

## The race

1. `userId=1`, request A starts (slow).
2. `userId=2`, request B starts (fast).
3. B resolves → shows user 2. ✅
4. A resolves → shows **user 1**. ❌ The screen says user 1 while the prop says 2.

The cleanup's `ignore` flag is the fix: when `userId` changes, React runs the previous effect's cleanup, so A's callback sees `ignore === true` and drops the result. (`AbortController` is the same idea, and it also cancels the network request.)

## A note on real code

This is **the last time you hand-roll fetching in an effect.** In real apps use a data library (TanStack Query, your router's loaders) or React's `use()` with Suspense, covered in module 6. You still need to understand this, because those tools solve exactly these problems.

## Your task

`UserProfile` fetches once and never again. Make it:

1. Refetch when `userId` changes.
2. Show `Loading…` while the *current* user is loading. Never show the previous user's name.
3. Ignore out-of-order responses.
