# Derive, don't sync

**Angular brain:** filtered list? `filtered = computed(() => this.contacts().filter(…))`. Or, the older way, keep a `filtered` field and update it in `ngOnChanges` and on every keystroke.

**React:** just compute it in the function body. The body *is* the `computed()`, and it re-runs whenever props or state change.

## The anti-pattern

The most common thing Angular devs (and plenty of React devs) write:

```tsx
const [query, setQuery] = useState('')
const [filtered, setFiltered] = useState(contacts)

useEffect(() => {
  setFiltered(contacts.filter((c) => c.includes(query)))
}, [query]) // forgot `contacts`… or remembered it, but still:
```

What's wrong with it:
1. **It's always one render late.** The component renders with stale `filtered`, *then* the effect runs, *then* it renders again. Two renders, and one of them was wrong.
2. **It's easy to desync.** Miss a dependency and it's stale for good.
3. **It's twice the state.** `filtered` can be derived entirely from `contacts` + `query`, so it shouldn't be state.

## The pattern

```tsx
const [query, setQuery] = useState('')
const filtered = contacts.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
```

That's it. Expensive? Wrap it in `useMemo(() => …, [contacts, query])`, but a filter over a few hundred items isn't expensive.

**Rule of thumb:** if you can calculate it from props and state, it isn't state. Keep the **minimal** state and derive everything else.

## Your task

`ContactSearch` keeps `filtered` and `count` in state and syncs them with an effect. When the parent passes new `contacts`, the list goes stale. Delete the redundant state and both effects, and derive everything.
