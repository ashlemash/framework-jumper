That's a complete React component: a function from props to JSX. No lifecycle, no metadata, no DI tokens.

- **Props are read-only.** Treat them like `input()` signals you can't `.set()`. Data goes down; the next exercises cover how changes come back up.
- **No `{{ }}` interpolation and no pipes.** `{formatDate(d)}` is just a function call. Pipes become ordinary functions.
- `<Greeting name="Sam" />` compiles to roughly `jsx(Greeting, { name: 'Sam' })`. React calls `Greeting` later, when it decides to render. **You never call components yourself.**
