You found the **minimal state** (which field, what text) and derived everything else from it. That's the core React state-design skill.

- In practice: start state in the component that uses it. When a sibling needs it too, lift it to the common parent. Reach for context or a store only when the lifting gets deep and painful ("prop drilling", module 4).
- `TemperatureInput` is now **dumb and reusable**: no state, all props. Angular calls these presentational components; React people say "controlled".
- The **store what was typed** trick is the general fix for any two-way conversion: dates, currency, units.
