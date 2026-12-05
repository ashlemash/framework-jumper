// Exercise: Refs, ViewChild and instance fields
import { useState, type Ref } from 'react'

export function SearchBar({ label }: { label: string }) {
  return (
    <div>
      <label>
        {label} <input id="search" />
      </label>
      <button onClick={() => document.getElementById('search')?.focus()}>Focus {label}</button>
    </div>
  )
}

export function FancyInput({ label }: { label: string; ref?: Ref<HTMLInputElement> }) {
  return (
    <label className="fancy">
      ✨ {label} <input />
    </label>
  )
}

export function ClickTracker() {
  const [clicks, setClicks] = useState(0)
  const [shown, setShown] = useState<number | null>(null)

  return (
    <div>
      <button onClick={() => setClicks(clicks + 1)}>Click me</button>
      <button onClick={() => setShown(clicks)}>Show</button>
      {shown !== null && <p>Clicks: {shown}</p>}
    </div>
  )
}

export default function Demo() {
  return (
    <div>
      <SearchBar label="Users" />
      <SearchBar label="Projects" />
      <FancyInput label="Fancy" />
      <ClickTracker />
    </div>
  )
}
