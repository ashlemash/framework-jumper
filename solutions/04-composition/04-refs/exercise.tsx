import { useRef, useState, type Ref } from 'react'

export function SearchBar({ label }: { label: string }) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <div>
      <label>
        {label} <input ref={input} />
      </label>
      <button onClick={() => input.current?.focus()}>Focus {label}</button>
    </div>
  )
}

export function FancyInput({ label, ref }: { label: string; ref?: Ref<HTMLInputElement> }) {
  return (
    <label className="fancy">
      ✨ {label} <input ref={ref} />
    </label>
  )
}

export function ClickTracker() {
  const clicks = useRef(0)
  const [shown, setShown] = useState<number | null>(null)

  return (
    <div>
      <button onClick={() => clicks.current++}>Click me</button>
      <button onClick={() => setShown(clicks.current)}>Show</button>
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
