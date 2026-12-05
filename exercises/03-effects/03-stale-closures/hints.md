Seconds: `setSeconds((s) => s + 1)` doesn't read `seconds` from the closure, so `[]` is fine.
---
`import { useEffectEvent } from 'react'`. Wrap the "what to do on keydown" logic: `const onShortcut = useEffectEvent((e: KeyboardEvent) => { … send() … })`
---
Inside the `[]` effect, register a plain handler that calls it: `const handler = (e: KeyboardEvent) => onShortcut(e)`. Don't put `onShortcut` in the deps array.
