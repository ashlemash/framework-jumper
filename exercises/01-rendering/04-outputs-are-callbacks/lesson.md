# Outputs are just callback props

**Angular brain:** data goes down through `input()` and events come up through `output()` / `EventEmitter`. Two-way binding is `[(value)]`, often via `model()`.

**React:** data goes down through props, and so do functions. A child "emits" by calling a function the parent handed it. There's no two-way binding: you pass a value and an `onChange`.

## Side by side

```ts
// Angular
export class RatingComponent {
  value = input.required<number>()
  changed = output<number>()
  pick(n: number) { this.changed.emit(n) }
}
// <app-rating [value]="stars()" (changed)="stars.set($event)" />
```

```tsx
// React
function Rating({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return <button onClick={() => onChange(value + 1)}>…</button>
}
// <Rating value={stars} onChange={setStars} />
```

## Conventions

- Event props are named `onSomething`, and the parent's handlers are usually `handleSomething`.
- DOM events are props too: `onClick`, `onChange`, `onSubmit`. They're camelCase and receive a synthetic event.
- `onClick={pick(3)}` **calls `pick` during render**. You want `onClick={() => pick(3)}`. Angular's `(click)="pick(3)"` hides this difference.

## Controlled components

`Rating` below holds **no state**. It shows whatever `value` it's given and *asks* its parent to change it. That's a **controlled component**, React's version of `[(ngModel)]`: the parent owns the truth, and the child renders it and reports intent. It's the most important pattern in React UI code.

## Your task

1. `Rating`: render `max` buttons (default 5), labelled `Rate 1` … `Rate N` via `aria-label`. Each shows ★ if `n <= value`, else ☆, and has `aria-pressed={n <= value}`. Clicking star `n` calls `onChange(n)`.
2. `RatingField`: own the value with `useState(0)`, render a `Rating`, and show `You rated N/5`.
