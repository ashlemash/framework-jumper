import { useState } from 'react'

export function useToggle(initial = false): [boolean, () => void] {
  const [on, setOn] = useState(initial)
  return [on, () => setOn((v) => !v)]
}

export type SetValue<T> = (value: T | ((prev: T) => T)) => void

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

export function useLocalStorage<T>(key: string, initial: T): [T, SetValue<T>] {
  const [stored, setStored] = useState<T>(() => readJson(key, initial))

  const setValue: SetValue<T> = (value) => {
    setStored((prev) => {
      const next = value instanceof Function ? value(prev) : value
      localStorage.setItem(key, JSON.stringify(next))
      return next
    })
  }

  return [stored, setValue]
}

export function Switch({ label }: { label: string }) {
  const [on, toggle] = useToggle()
  return (
    <button role="switch" aria-checked={on} onClick={toggle}>
      {label}
    </button>
  )
}

export function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light')
  return <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>Theme: {theme}</button>
}

export default function Demo() {
  return (
    <div>
      <Switch label="Wi-Fi" /> <Switch label="Bluetooth" />
      <p>
        <ThemeToggle /> (reload the page, it remembers)
      </p>
    </div>
  )
}
