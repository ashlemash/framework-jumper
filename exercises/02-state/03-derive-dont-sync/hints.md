Keep `query` as state. Everything else comes from `query` plus `contacts`. Delete `filtered`, `count` and both `useEffect`s.
---
`const filtered = contacts.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))` and `const count = filtered.length`, both right in the function body.
