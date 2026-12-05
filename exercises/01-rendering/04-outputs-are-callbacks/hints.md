Inside the `<div>`: `{stars.map((n) => <button key={n} …>{n <= value ? '★' : '☆'}</button>)}`
---
Attributes: `aria-label={`Rate ${n}`}`, `aria-pressed={n <= value}`, `onClick={() => onChange(n)}`. Note the arrow function: `onClick={onChange(n)}` would *call* it while rendering.
---
`RatingField`: `const [rating, setRating] = useState(0)`, then `<Rating value={rating} onChange={setRating} />`. A setter is already a `(value) => void`, so you can pass it straight through.
