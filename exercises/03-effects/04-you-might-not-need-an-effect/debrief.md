Two effects deleted, two bugs fixed. The best `useEffect` is often the one you delete.

- **`key` for resets** is the React replacement for "reset the form in `ngOnChanges`". If you want to keep each profile's draft instead of discarding it, lift the drafts into the parent: `Record<id, string>`.
- **Events go in event handlers.** The handler knows *why* something happened ("the user typed"). An effect only knows *that* state changed, which is why it fired on mount.
- Further reading, worth the 20 minutes: react.dev, "You Might Not Need an Effect". It's the best page in the React docs.
