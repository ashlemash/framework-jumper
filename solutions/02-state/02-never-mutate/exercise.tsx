import { useState, type FormEvent } from 'react'

export type Item = { id: number; name: string; bought: boolean }

let nextId = 1000

export function ShoppingList({ initialItems }: { initialItems: Item[] }) {
  const [items, setItems] = useState(initialItems)
  const [draft, setDraft] = useState('')

  function add(e: FormEvent) {
    e.preventDefault()
    if (!draft.trim()) return
    setItems([...items, { id: nextId++, name: draft.trim(), bought: false }])
    setDraft('')
  }

  function toggle(id: number) {
    setItems(items.map((i) => (i.id === id ? { ...i, bought: !i.bought } : i)))
  }

  function remove(id: number) {
    setItems(items.filter((i) => i.id !== id))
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
