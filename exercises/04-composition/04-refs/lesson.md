# Refs: ViewChild and instance fields

**Angular brain:** `@ViewChild('search') input!: ElementRef<HTMLInputElement>` (or `viewChild()`) to reach the DOM. Private class fields like `private timerId?: number` for bookkeeping the template never shows.

**React:** `useRef` does both jobs. It's a box, `{ current }`, that survives re-renders, and **changing it doesn't cause a render**.

## Side by side

```ts
// Angular
@Component({ template: `<input #search /><button (click)="focus()">Focus</button>` })
export class SearchBar {
  search = viewChild.required<ElementRef<HTMLInputElement>>('search')
  focus() { this.search().nativeElement.focus() }
}
```

```tsx
// React
function SearchBar() {
  const search = useRef<HTMLInputElement>(null)
  return (
    <>
      <input ref={search} />
      <button onClick={() => search.current?.focus()}>Focus</button>
    </>
  )
}
```

## Two uses, one hook

| Use | Angular equivalent | Notes |
| --- | --- | --- |
| `ref={myRef}` on a DOM element | `viewChild` / `ElementRef` | React sets `.current` after mount and clears it on unmount |
| `useRef(initial)` as a mutable box | a private instance field | for timer ids, previous values, counters the UI doesn't show |

**State vs ref:** if the UI shows it, it's state. If it's bookkeeping, use a ref. Reading or writing `ref.current` **during render** is a smell: refs are for handlers and effects.

## Passing refs to your own components

React 19: `ref` is just a prop. Accept it and put it on the element you want to expose:

```tsx
function FancyInput({ label, ref }: { label: string; ref?: Ref<HTMLInputElement> }) {
  return <label>{label} <input ref={ref} /></label>
}
```

(Before 19 this needed `forwardRef(...)`. You'll see it in older code.)

## Your task

1. `SearchBar` focuses by `document.getElementById`, which breaks when there are two of them. Use a ref.
2. `FancyInput`: accept a `ref` prop and attach it to the inner `<input>`.
3. `ClickTracker` re-renders on every click just to count clicks nobody sees until **Show**. Count in a ref; only **Show** should render.
