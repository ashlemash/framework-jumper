# You might not need an effect

**Angular brain:** `ngOnChanges` resets the form when the `profile` input changes. An `effect()` watches a signal and notifies the parent.

**React:** both are **effect anti-patterns**. Effects are for syncing with *external* systems. Reacting to your own props, state or events almost always has a better tool.

## Anti-pattern 1: resetting state when a prop changes

```tsx
// ❌ renders with the stale draft first, then fixes it a render later
useEffect(() => setDraft(profile.name), [profile])
```

```tsx
// ✅ tell React it's a *different* editor. New key = fresh component = fresh state
<NameEditor key={profile.id} profile={profile} />
```

Remember from module 1: `key` is **identity**. Change it and React unmounts the old instance (and its state) and mounts a new one. That's how you get `ngOnChanges`-style resets with no effect at all.

## Anti-pattern 2: notifying the parent from an effect

```tsx
// ❌ also fires on mount, and on every remount, and one render late
useEffect(() => { onChange(draft) }, [draft])
```

```tsx
// ✅ the user typed, which is an event, so handle it in the event handler
function handleChange(value: string) {
  setDraft(value)
  onChange(value)
}
```

## The decision rule

Ask **why** the code needs to run:
- **Because the user did something** → event handler.
- **Because the component is on screen and must stay in sync with something outside React** (socket, timer, DOM API, analytics "page viewed") → effect.
- **Because some value can be computed from others** → compute it during render (module 2).
- **Because a prop changed and state should reset** → `key`.

## Your task

`ProfilePicker` lets you pick a profile and rename it in a `NameEditor`.

1. Switching profiles keeps the *previous* profile's draft. Fix it with a `key`, no effects.
2. `NameEditor` calls `onChange` from an effect, so it fires on mount (and on every switch, once you've done step 1). Make it fire **only** when the user types.
