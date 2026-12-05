import { StrictMode, useEffect, useState, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'

/**
 * A scratch page for poking at exercises in a real browser.
 * Every exercise.tsx default-exports a small demo; pick one from the sidebar.
 * Run with `npm run dev`.
 */
const modules = import.meta.glob<{ default?: ComponentType }>('../exercises/**/exercise.tsx')

const ids = Object.keys(modules)
  .map((p) => p.replace('../exercises/', '').replace('/exercise.tsx', ''))
  .sort()

function Playground() {
  const [selected, setSelected] = useState(() => location.hash.slice(1) || ids[0])
  const [Demo, setDemo] = useState<ComponentType | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    location.hash = selected
    let ignore = false
    setDemo(null)
    setError(null)
    modules[`../exercises/${selected}/exercise.tsx`]?.()
      .then((mod) => {
        if (ignore) return
        if (mod.default) setDemo(() => mod.default!)
        else setError('This exercise has no default export to demo.')
      })
      .catch((e: unknown) => !ignore && setError(String(e)))
    return () => {
      ignore = true
    }
  }, [selected])

  return (
    <div style={{ display: 'flex', fontFamily: 'system-ui, sans-serif', minHeight: '100vh' }}>
      <nav style={{ width: 300, borderRight: '1px solid #ddd', padding: 12, fontSize: 14 }}>
        <h3 style={{ marginTop: 0 }}>Exercises</h3>
        {ids.map((id) => (
          <div key={id}>
            <button
              onClick={() => setSelected(id)}
              style={{
                all: 'unset',
                cursor: 'pointer',
                display: 'block',
                padding: '3px 6px',
                borderRadius: 4,
                background: id === selected ? '#e8eefc' : undefined,
                fontWeight: id === selected ? 600 : 400,
              }}
            >
              {id}
            </button>
          </div>
        ))}
      </nav>
      <main style={{ flex: 1, padding: 24 }}>
        <h2 style={{ marginTop: 0 }}>{selected}</h2>
        {error && <pre style={{ color: 'crimson', whiteSpace: 'pre-wrap' }}>{error}</pre>}
        {Demo && <Demo key={selected} />}
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Playground />
  </StrictMode>,
)
