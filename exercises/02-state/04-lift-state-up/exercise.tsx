// Exercise: Lift state up
import { useState } from 'react'

// ── helpers (done for you) ──────────────────────────────────────────────────
export const toCelsius = (f: number) => ((f - 32) * 5) / 9
export const toFahrenheit = (c: number) => (c * 9) / 5 + 32
/** Converts a raw input string; returns '' for empty/invalid input. Rounds to 2dp. */
export function tryConvert(value: string, convert: (n: number) => number): string {
  const n = Number.parseFloat(value)
  if (Number.isNaN(n)) return ''
  return String(Math.round(convert(n) * 100) / 100)
}

// ── components ─────────────────────────────────────────────────────────────
export type TemperatureInputProps = {
  label: string
  value: string // ← TODO: use these two props
  onChange: (value: string) => void // ← instead of local state
}

export function TemperatureInput({ label }: TemperatureInputProps) {
  const [value, setValue] = useState('') // TODO: this state is in the wrong place

  return (
    <label>
      {label} <input value={value} onChange={(e) => setValue(e.target.value)} />
    </label>
  )
}

export function Converter() {
  // TODO: own the state here, derive the other scale, show Boiling!/Freezing!
  return (
    <div>
      <TemperatureInput label="Celsius" value="" onChange={() => {}} />
      <TemperatureInput label="Fahrenheit" value="" onChange={() => {}} />
    </div>
  )
}

export default function Demo() {
  return <Converter />
}
