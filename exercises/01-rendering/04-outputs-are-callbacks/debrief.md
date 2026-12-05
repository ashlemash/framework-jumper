That's **controlled components**, the pattern behind every form input in React.

- `onChange={setRating}` works because a setter is just a function. No `$event`, no `.emit()`.
- "Data down, callbacks up" scales into **lifting state up**: when two siblings need the same value, move the `useState` to their common parent and pass down value plus callback. Angular devs usually reach for a shared service here. In React, lifting comes first and context (module 4) is for when lifting gets painful.
- Native inputs work the same way: `<input value={text} onChange={(e) => setText(e.target.value)} />`. Leave out `onChange` and the input becomes read-only. Try it in the playground.
