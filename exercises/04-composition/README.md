# Composition: where DI and content projection went

Angular gives you dedicated machinery for sharing things: content projection, template outlets, services, the injector tree, `@ViewChild`.

React does all of it with the tools you already have:

> **Props (including JSX and functions as props), hooks (reusable stateful logic), and context (a scoped value any descendant can read).**

There's no injector and no metadata. This module maps each Angular mechanism to its React equivalent, and shows where they differ, because some of the differences will catch you out.
