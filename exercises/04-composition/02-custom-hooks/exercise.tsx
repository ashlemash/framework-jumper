// Exercise: Custom hooks are not services
import { useState } from 'react'

export function useToggle(initial = false): [boolean, () => void] {
  // TODO
  throw new Error('useToggle is not implemented yet')
}

export type SetValue<T> = (value: T | ((prev: T) => T)) => void

export function useLocalStorage<T>(key: string, initial: T): [T, SetValue<T>] {
  // TODO
  throw new Error('useLocalStorage is not implemented yet')
}

// ── refactor these once your hooks work ─────────────────────────────────────

export function Switch({ label }: { label: string }) {
  const [on, setOn] = useState(false)
  return (
    <button role="switch" aria-checked={on} onClick={() => setOn(!on)}>
      {label}
    </button>
  )
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return JSON.parse(localStorage.getItem('theme') ?? '"light"')
    } catch {
      return 'light'
    }
  })

  function flip() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    localStorage.setItem('theme', JSON.stringify(next))
  }

  return <button onClick={flip}>Theme: {theme}</button>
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
