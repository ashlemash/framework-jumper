Destructure props right in the signature, defaults included:
`function Greeting({ name, excited = false }: GreetingProps)`
---
Text and `{}` expressions can sit next to each other: `<h1>Hello, {name}{excited ? '!' : '.'}</h1>`
---
Rendering another component is just a tag: `<Greeting name={name} />`. Use `{}` for any non-string prop value.
