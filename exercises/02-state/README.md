# State: snapshots, not signals

Angular signals and `useState` look similar: a value plus a setter. They behave differently in one important way:

> **A signal is a live box. You read it and get the latest value. React state is a snapshot. Inside a render, and inside every handler created during that render, `count` is fixed.**

This module covers what follows from that: batching, updater functions, why you never mutate state, why derived values shouldn't be stored, and where shared state should live.
