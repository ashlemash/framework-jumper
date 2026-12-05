// Exercise: You might not need an effect
import { useEffect, useState } from 'react'

export type Profile = { id: number; name: string }

export function NameEditor({ profile, onChange }: { profile: Profile; onChange: (name: string) => void }) {
  const [draft, setDraft] = useState(profile.name)

  useEffect(() => {
    onChange(draft)
  }, [draft])

  return (
    <label>
      Name <input value={draft} onChange={(e) => setDraft(e.target.value)} />
    </label>
  )
}

export function ProfilePicker({
  profiles,
  onRename,
}: {
  profiles: Profile[]
  onRename?: (id: number, name: string) => void
}) {
  const [selectedId, setSelectedId] = useState(profiles[0].id)
  const selected = profiles.find((p) => p.id === selectedId)!

  return (
    <div>
      {profiles.map((p) => (
        <button key={p.id} onClick={() => setSelectedId(p.id)} aria-pressed={p.id === selectedId}>
          {p.name}
        </button>
      ))}
      <NameEditor profile={selected} onChange={(name) => onRename?.(selected.id, name)} />
    </div>
  )
}

export default function Demo() {
  return (
    <ProfilePicker
      profiles={[
        { id: 1, name: 'Ada Lovelace' },
        { id: 2, name: 'Grace Hopper' },
      ]}
      onRename={(id, name) => console.log('rename', id, name)}
    />
  )
}
