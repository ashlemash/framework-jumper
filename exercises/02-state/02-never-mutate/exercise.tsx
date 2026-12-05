// Exercise: Never mutate state
import { useState, type FormEvent } from 'react'

export type Item = { id: number; name: string; bought: boolean }

let nextId = 1000

export function ShoppingList({ initialItems }: { initialItems: Item[] }) {
  const [items, setItems] = useState(initialItems)
  const [draft, setDraft] = useState('')

  function add(e: FormEvent) {
    e.preventDefault()
    if (!draft.trim()) return
    items.push({ id: nextId++, name: draft.trim(), bought: false })
    setItems(items)
    setDraft('') // ← this second update causes the re-render that hides the bug
  }

  function toggle(id: number) {
    const item = items.find((i) => i.id === id)!
    item.bought = !item.bought
    setItems(items)
  }

  function remove(id: number) {
    items.splice(
      items.findIndex((i) => i.id === id),
      1,
    )
    setItems(items)
  }

  const left = items.filter((i) => !i.bought).length

  return (
    <div>
      <form onSubmit={add}>
        <input aria-label="New item" value={draft} onChange={(e) => setDraft(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <label>
              <input type="checkbox" checked={item.bought} onChange={() => toggle(item.id)} />
              {item.name}
            </label>
            <button aria-label={`Remove ${item.name}`} onClick={() => remove(item.id)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
      <p>{left} left to buy</p>
    </div>
  )
}

export default function Demo() {
  return (
    <ShoppingList
      initialItems={[
        { id: 1, name: 'Coffee', bought: false },
        { id: 2, name: 'More coffee', bought: false },
      ]}
    />
  )
}
