import { useState } from 'react'

export function Counter() {
  const [count, setCount] = useState(0)
  const double = count * 2

  return (
    <div>
      <p>Count: {count}</p>
      <p>Double: {double}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

export default function Demo() {
  return <Counter />
}
