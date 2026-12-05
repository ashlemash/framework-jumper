# Children and slots

**Angular brain:** `<ng-content>` for projection, `<ng-content select="[actions]">` for named slots, `ngTemplateOutlet` with a context when the child needs to render *your* template with *its* data.

**React:** JSX is a value, so you can pass it as a prop. `children` is the default slot. Named slots are just props. A template with context is just a **function that returns JSX** (a "render prop").

## Side by side

```html
<!-- Angular -->
<app-card>
  <h3 card-title>Settings</h3>
  <p>Body content</p>
  <button card-actions>Save</button>
</app-card>
```

```tsx
// React
<Card title="Settings" actions={<button>Save</button>}>
  <p>Body content</p>
</Card>

function Card({ title, actions, children }: { title: ReactNode; actions?: ReactNode; children: ReactNode }) {
  return (
    <article>
      <header><h3>{title}</h3></header>
      <div>{children}</div>
      {actions && <footer>{actions}</footer>}
    </article>
  )
}
```

## Templates with context → render props

```html
<!-- Angular -->
<app-list [items]="users">
  <ng-template let-user let-i="index">{{ i + 1 }}. {{ user.name }}</ng-template>
</app-list>
```

```tsx
// React
<List items={users} getKey={(u) => u.id} renderItem={(user, i) => <>{i + 1}. {user.name}</>} />
```

The child calls `renderItem(item, index)` wherever it wants the content. No `TemplateRef`, no `ViewContainerRef`, no `@ContentChild`. It's a function call.

**Types:** `ReactNode` covers anything renderable (JSX, strings, numbers, null, arrays). Use it for slot props. Components can also be **generic**: `function List<T>(props: ListProps<T>)` works as you'd hope.

## Your task

1. Finish `Card`: an `<article>` with the title in a `<header>` `<h3>`, `children` in the body, and a `<footer>` with `actions` **only if** actions were provided.
2. Implement the generic `List<T>`: a `<ul>` with an `<li>` per item, keyed with `getKey(item)` and containing `renderItem(item, index)`. If there are no items, render the `empty` prop instead (default `Nothing here.`).
