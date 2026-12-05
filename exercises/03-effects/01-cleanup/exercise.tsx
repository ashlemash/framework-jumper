// Exercise: Effects and cleanup
import { useEffect, useState } from 'react'

export function Ticker({ intervalMs = 1000 }: { intervalMs?: number }) {
  const [ticks, setTicks] = useState(0)

  useEffect(() => {
    setInterval(() => setTicks((t) => t + 1), intervalMs)
  })

  return <p>Ticks: {ticks}</p>
}

export default function Demo() {
  const [show, setShow] = useState(true)
  const [ms, setMs] = useState(1000)
  return (
    <div>
      <button onClick={() => setShow((s) => !s)}>{show ? 'Unmount' : 'Mount'}</button>
      <button onClick={() => setMs((m) => (m === 1000 ? 200 : 1000))}>Interval: {ms}ms</button>
      {show && <Ticker intervalMs={ms} />}
    </div>
  )
}
