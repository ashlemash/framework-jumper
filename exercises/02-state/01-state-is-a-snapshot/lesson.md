# State is a snapshot

**Angular brain:** `score.set(score() + 1)` three times adds 3, because each `score()` read sees the latest value.

**React:** `setScore(score + 1)` three times adds **1**. `score` is a constant for this render. Setters don't change it; they *request* a re-render with a new value.

## Side by side

```ts
// Angular signals: synchronous, live
addThree() {
  this.score.set(this.score() + 1) // 1
  this.score.set(this.score() + 1) // 2
  this.score.set(this.score() + 1) // 3
}
```

```tsx
// React: score is 0 for this whole render
function addThree() {
  setScore(score + 1) // "make it 0 + 1"
  setScore(score + 1) // "make it 0 + 1"
  setScore(score + 1) // "make it 0 + 1"  → 1
}
```

## The fix: updater functions

Pass a function instead of a value. React queues them and runs each one on the result of the previous:

```tsx
setScore((s) => s + 1)
setScore((s) => s + 1)
setScore((s) => s + 1) // → 3
```

Updates are **batched**: React handles all the setters from one event, then renders once.

## The other trap: "reading back" state

```tsx
setScore(score + 1)
onScoreChange(score) // still the OLD score. The snapshot didn't change.
```

There's nothing to read back. If you need the new value, **compute it first** and use it in both places:

```tsx
const next = score + 1
setScore(next)
onScoreChange(next)
```

## Your task

`ScoreBoard` has two bugs:

1. **+3** adds 1. Fix it.
2. `onScoreChange` should receive the **new** score after every change, but it gets the old one. Fix both buttons.
