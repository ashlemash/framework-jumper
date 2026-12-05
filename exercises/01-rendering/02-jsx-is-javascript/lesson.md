# Control flow is just JavaScript

**Angular brain:** `@if`, `@for (...; track ...)`, `@empty`, `[class.done]`. The template language has its own control flow.

**React:** JSX has no control flow of its own. You use JS expressions: ternaries, `&&`, and `.map()`.

## Side by side

```html
<!-- Angular -->
@if (tasks().length) {
  <ul>
    @for (task of tasks(); track task.id) {
      <li [class.done]="task.done">{{ task.title }}</li>
    }
  </ul>
} @else {
  <p>Nothing to do.</p>
}
```

```tsx
// React
{tasks.length > 0 ? (
  <ul>
    {tasks.map((task) => (
      <li key={task.id} className={task.done ? 'done' : undefined}>
        {task.title}
      </li>
    ))}
  </ul>
) : (
  <p>Nothing to do.</p>
)}
```

## Things to know

- **`key` is `track`.** React uses it to match old list items to new ones. Without it you get a console warning, and later some subtle state bugs. Use a stable id, not the array index.
- **`{}` takes expressions only.** No `if` statements inside JSX. For complex branching, compute a variable *before* the `return`. The function body is just JS, so use it.
- **`cond && <X/>` gotcha.** `false`, `null`, `undefined` and `true` render nothing. `0` and `NaN` render as text. So `{items.length && <List/>}` shows a literal **0** when the list is empty, a classic React bug. Use `items.length > 0 && ...`.
- **No `[class.x]` binding.** `className` is a string you build however you like. (Libraries like `clsx` exist for this.)

## Your task

`TaskList` in `exercise.tsx` is half ported from Angular. Finish it:

1. Render a `<ul>` with one `<li>` per task, keyed by `id`. Done tasks get `className="done"`.
2. When there are no tasks, render `<p>Nothing to do. Suspicious.</p>` and **no** `<ul>`.
3. The "remaining" line is already there, and it has the `0` bug. Fix it.
