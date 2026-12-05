// Exercise: Outputs are just callback props

export type RatingProps = {
  value: number
  max?: number
  onChange: (value: number) => void
}

export function Rating({ value, max = 5, onChange }: RatingProps) {
  // Handy: an array [1, 2, …, max] to .map() over
  const stars = Array.from({ length: max }, (_, i) => i + 1)

  return (
    <div>
      {/* TODO: one <button> per star. aria-label="Rate n", aria-pressed, ★/☆, onClick → onChange(n) */}
    </div>
  )
}

export function RatingField() {
  // TODO: hold the rating in state, render <Rating>, and show "You rated N/5"
  return null
}

export default function Demo() {
  return <RatingField />
}
