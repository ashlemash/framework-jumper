`useToggle`: `const [on, setOn] = useState(initial)` and return `[on, () => setOn((v) => !v)]`. Use the updater form so two calls in one batch flip twice.
---
`useLocalStorage` init: `useState<T>(() => { try { const raw = localStorage.getItem(key); return raw === null ? initial : JSON.parse(raw) } catch { return initial } })`
---
For the setter, accept both forms. Either write storage in the setter (`setStored((prev) => { const next = value instanceof Function ? value(prev) : value; localStorage.setItem(key, JSON.stringify(next)); return next })`) or sync it in an effect on `[key, stored]`. Writing to localStorage *is* syncing with an external system, so an effect is legitimate here.
