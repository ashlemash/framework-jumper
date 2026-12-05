// Exercise: Derive, don't sync
import { useEffect, useState } from 'react'

export type Contact = { id: number; name: string }

export function ContactSearch({ contacts }: { contacts: Contact[] }) {
  const [query, setQuery] = useState('')
  const [filtered, setFiltered] = useState(contacts)
  const [count, setCount] = useState(contacts.length)

  useEffect(() => {
    setFiltered(contacts.filter((c) => c.name.toLowerCase().includes(query.toLowerCase())))
  }, [query])

  useEffect(() => {
    setCount(filtered.length)
  }, [filtered])

  return (
    <div>
      <input aria-label="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
      <p>{count === 1 ? '1 match' : `${count} matches`}</p>
      <ul>
        {filtered.map((c) => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default function Demo() {
  return (
    <ContactSearch
      contacts={[
        { id: 1, name: 'Ada Lovelace' },
        { id: 2, name: 'Grace Hopper' },
        { id: 3, name: 'Margaret Hamilton' },
      ]}
    />
  )
}
