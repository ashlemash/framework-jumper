`useRef` is your escape hatch out of React's render cycle: to the DOM, or to plain mutable memory.

- **Imperative DOM work** (focus, scroll, measuring, third-party widgets) is the only time you touch the DOM directly. Everything else goes through state.
- **`useImperativeHandle`** lets a component expose a custom API through its ref (`{ focus, clear }`) instead of the raw element, like exposing public methods on a `viewChild` component. Use it sparingly.
- **Module 4 done.** You've now mapped Angular's main building blocks: components, inputs/outputs, signals/computed, lifecycle/effects, content projection, services/DI, and ViewChild. From here on it's mostly the ecosystem and React-specific features. See CURRICULUM.md.
