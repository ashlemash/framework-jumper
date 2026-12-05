# Effects: synchronising with the outside world

`useEffect` is the most misused hook in React, and Angular developers misuse it in very predictable ways, because it *looks* like `ngOnInit`, `ngOnChanges` and `ngOnDestroy` rolled into one.

It isn't a lifecycle hook. The better mental model:

> **An effect keeps something outside React (a timer, a socket, a subscription, the DOM, a fetch) in sync with the current props and state. It starts the sync, and its cleanup stops it. React re-runs it whenever the values it depends on change.**

This module covers cleanup, dependency arrays, race conditions, stale closures, and the large set of cases where you **don't need an effect at all**.
