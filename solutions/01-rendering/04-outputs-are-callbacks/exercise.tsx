import { useState } from 'react'

export type RatingProps = {
  value: number
  max?: number
  onChange: (value: number) => void
}

export function Rating({ value, max = 5, onChange }: RatingProps) {
  const stars = Array.from({ length: max }, (_, i) => i + 1)

  return (
    <div>
      {stars.map((n) => (
        <button key={n} aria-label={`Rate ${n}`} aria-pressed={n <= value} onClick={() => onChange(n)}>
          {n <= value ? '★' : '☆'}
        </button>
      ))}
    </div>
  )
}

export function RatingField() {
  const [rating, setRating] = useState(0)
  return (
    <div>
      <Rating value={rating} onChange={setRating} />
      <p>You rated {rating}/5</p>
    </div>
  )
}

export default function Demo() {
  return <RatingField />
}
