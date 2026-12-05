**Each render's functions see that render's values.** Once that clicks, stale closures stop being mysterious.

- In Angular this bug can't happen, because handlers read through `this`. React traded that away so that each render is a consistent snapshot. You never see half-updated state mid-handler.
- `useRef` is the older escape hatch: `latest.current = message` every render, then read `latest.current` in the listener. `useEffectEvent` is the official, safer version of that pattern.
- Litmus test for effect events: "should a change to X **restart** the subscription?" If yes, X is a dependency. If X only matters **when the event fires**, read it in an effect event.
