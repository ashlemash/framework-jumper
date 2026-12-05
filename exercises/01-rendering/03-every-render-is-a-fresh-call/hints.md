`import { useState } from 'react'`, then `const [count, setCount] = useState(0)` replaces the `let`.
---
Don't mutate `count`; there's no `count++`. Call `setCount(count + 1)` and let React call your function again with the new value.
---
`Double` doesn't need state of its own. A plain `const double = count * 2` in the function body is enough.
