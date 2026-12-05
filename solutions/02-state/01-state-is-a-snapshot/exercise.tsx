import { useState } from 'react'

export function ScoreBoard({ onScoreChange }: { onScoreChange?: (score: number) => void }) {
  const [score, setScore] = useState(0)

  function add(amount: number) {
    const next = score + amount
    setScore(next)
    onScoreChange?.(next)
  }

  return (
    <div>
      <p>Score: {score}</p>
      <button onClick={() => add(1)}>+1</button>
      <button onClick={() => add(3)}>+3</button>
    </div>
  )
}

export default function Demo() {
  return <ScoreBoard onScoreChange={(s) => console.log('parent heard:', s)} />
}
