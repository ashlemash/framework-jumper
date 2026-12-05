Content projection, named slots and template outlets all came down to **passing values and functions as props**.

- Since JSX is a value, slots can be computed, conditional, or defaulted with ordinary JS. There's no `ngProjectAs` or `select` syntax to learn.
- A **render prop** gives you `ngTemplateOutlet` with context in a type-safe way: `renderItem`'s parameters are fully typed from `T`.
- You'll also see **compound components** (`<Tabs><Tabs.List/><Tabs.Panel/></Tabs>`, as in Radix and Headless UI). They're children plus context, which is two exercises from now.
