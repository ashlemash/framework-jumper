The template "language" is just JavaScript, so anything you can do in JS you can do here. That's a lot of flexibility and also a lot of ways to write a mess.

- When JSX gets dense, **pull logic up above the `return`**: `const content = tasks.length ? <List/> : <Empty/>`. JSX elements are plain values you can store in variables, pass around, and put in arrays.
- **`key` does more than speed up diffing.** It's identity. If the key changes, React throws away the old element *and its state* and makes a new one. You'll use that on purpose in module 3.
- For `className` logic, most codebases use `clsx`: `clsx('task', { done: task.done })`, which is close to `[ngClass]`.
