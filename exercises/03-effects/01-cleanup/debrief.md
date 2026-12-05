That's the effect shape you'll use most: **set up, return the teardown, list the inputs.**

- Cleanup isn't only `ngOnDestroy`. It also runs **before each re-run**. One function covers "unsubscribe from the old thing" and "destroy", which Angular keeps separate.
- `setTicks((t) => t + 1)` matters. With `setTicks(ticks + 1)`, the interval callback captures `ticks` from the render that created it, and you'd need `ticks` in the deps, so the interval would be torn down and rebuilt every tick. That's the **stale closure** problem, and it gets its own exercise shortly.
- RxJS analogy: an effect is a subscription. `[deps]` changing is like `switchMap`: unsubscribe from the old one, subscribe again with the new values.
