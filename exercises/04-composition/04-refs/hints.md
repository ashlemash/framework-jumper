`SearchBar`: `const input = useRef<HTMLInputElement>(null)`, then `<input ref={input} />` and `onClick={() => input.current?.focus()}`. Drop the `id`, since duplicate ids were the bug.
---
`FancyInput`: destructure `ref` alongside `label` and pass it straight on: `<input ref={ref} />`.
---
`ClickTracker`: `const clicks = useRef(0)`, and `clicks.current++` on click. On Show, `setShown(clicks.current)`. Only that set causes a render.
