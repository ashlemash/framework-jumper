`.map()` returns an array of elements, and JSX renders arrays. So `{tasks.map((t) => <li key={t.id}>{t.title}</li>)}` works inside the `<ul>`.
---
For list-or-empty-state, a ternary is the closest thing to `@if/@else`: `{tasks.length > 0 ? <ul>…</ul> : <p>…</p>}`
---
`{remaining && …}` renders `0` when `remaining` is 0. Make the left side a real boolean: `remaining > 0 && …`
