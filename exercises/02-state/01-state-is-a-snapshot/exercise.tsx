// Exercise: State is a snapshot
import { useState } from 'react'

export function ScoreBoard({ onScoreChange }: { onScoreChange?: (score: number) => void }) {
  const [score, setScore] = useState(0)

  function addOne() {
    setScore(score + 1)
    onScoreChange?.(score)
  }

  function addThree() {
    setScore(score + 1)
    setScore(score + 1)
    setScore(score + 1)
    onScoreChange?.(score)
  }

  return (
    <div>
      <p>Score: {score}</p>
      <button onClick={addOne}>+1</button>
      <button onClick={addThree}>+3</button>
    </div>
  )
}

export default function Demo() {
  return <ScoreBoard onScoreChange={(s) => console.log('parent heard:', s)} />
}
