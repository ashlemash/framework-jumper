import { useEffect, useState } from 'react'

export type User = { id: number; name: string }
export type FetchUser = (id: number) => Promise<User>

export function UserProfile({ userId, fetchUser }: { userId: number; fetchUser: FetchUser }) {
  const [data, setData] = useState<User | null>(null)

  useEffect(() => {
    let ignore = false
    fetchUser(userId).then((u) => {
      if (!ignore) setData(u)
    })
    return () => {
      ignore = true
    }
  }, [userId, fetchUser])

  // Only show data that belongs to the id we're showing right now.
  const user = data?.id === userId ? data : null

  if (!user) return <p>Loading…</p>
  return <h2>{user.name}</h2>
}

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
