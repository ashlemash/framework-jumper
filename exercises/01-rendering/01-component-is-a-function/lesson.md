# A component is just a function

**Angular brain:** a component is a decorated class with a template, inputs, and a selector.

**React:** a component is a function that takes one object (`props`) and returns JSX. That's all of it.

## Side by side

```ts
// Angular
@Component({
  selector: 'app-greeting',
  template: `<h1>Hello, {{ name() }}{{ excited() ? '!' : '.' }}</h1>`,
})
export class GreetingComponent {
  name = input.required<string>()
  excited = input(false)
}
```

```tsx
// React
type GreetingProps = { name: string; excited?: boolean }

export function Greeting({ name, excited = false }: GreetingProps) {
  return <h1>Hello, {name}{excited ? '!' : '.'}</h1>
}

// usage: <Greeting name="Ash" excited />
```

## What maps to what

| Angular | React |
| --- | --- |
| `@Component` + class | a function, with a capital first letter |
| `selector: 'app-greeting'` | the function's name: `<Greeting />` |
| `input.required<string>()` | a required prop in the props type |
| `input(false)` | a destructuring default: `{ excited = false }` |
| `{{ expr }}` | `{expr}`, which takes any JS expression |
| `imports: [OtherComponent]` | a normal ES `import` |

There are no modules and no declarations. If you can import the function, you can render it.

**Capital letters matter.** `<greeting />` is treated as an HTML tag; `<Greeting />` calls your function.

**JSX is not HTML.** It compiles to function calls, so attributes are JS props: `className` instead of `class`, `htmlFor` instead of `for`, and `style={{ color: 'red' }}` takes an object.

## Your task

In `exercise.tsx`:

1. Implement `Greeting`: render an `<h1>` reading `Hello, <name>.`, or `Hello, <name>!` when `excited` is set.
2. Implement `UserCard`: a `<section>` containing a `Greeting` for `name`, then a `<p>` with the `role`. `role` defaults to `Developer`.
