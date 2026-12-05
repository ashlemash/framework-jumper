// Exercise: Dependencies and race conditions
import { useEffect, useState } from 'react'

export type User = { id: number; name: string }
export type FetchUser = (id: number) => Promise<User>

// `fetchUser` arrives as a prop so the tests can control timing. Think of it as
// a poor man's injected service.
export function UserProfile({ userId, fetchUser }: { userId: number; fetchUser: FetchUser }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    fetchUser(userId).then(setUser)
  }, [])

  if (!user) return <p>Loading…</p>
  return <h2>{user.name}</h2>
}

// ── demo: a fake API with random latency, so you can watch the race ──────────
const names = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Katherine Johnson']
const fakeFetch: FetchUser = (id) =>
  new Promise((r) => setTimeout(() => r({ id, name: names[id % names.length] }), Math.random() * 1500))

export default function Demo() {
  const [id, setId] = useState(0)
  return (
    <div>
      {names.map((n, i) => (
        <button key={n} onClick={() => setId(i)}>
          {n.split(' ')[0]}
        </button>
      ))}
      <UserProfile userId={id} fetchUser={fakeFetch} />
    </div>
  )
}
