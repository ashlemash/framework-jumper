import { useState } from 'react'

export const toCelsius = (f: number) => ((f - 32) * 5) / 9
export const toFahrenheit = (c: number) => (c * 9) / 5 + 32
export function tryConvert(value: string, convert: (n: number) => number): string {
  const n = Number.parseFloat(value)
  if (Number.isNaN(n)) return ''
  return String(Math.round(convert(n) * 100) / 100)
}

export type TemperatureInputProps = {
  label: string
  value: string
  onChange: (value: string) => void
}

export function TemperatureInput({ label, value, onChange }: TemperatureInputProps) {
  return (
    <label>
      {label} <input value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

type Scale = 'c' | 'f'

export function Converter() {
  const [temp, setTemp] = useState<{ scale: Scale; value: string }>({ scale: 'c', value: '' })

  const celsius = temp.scale === 'c' ? temp.value : tryConvert(temp.value, toCelsius)
  const fahrenheit = temp.scale === 'f' ? temp.value : tryConvert(temp.value, toFahrenheit)

  const c = Number.parseFloat(celsius)
  const verdict = c >= 100 ? 'Boiling!' : c <= 0 ? 'Freezing!' : null

  return (
    <div>
      <TemperatureInput label="Celsius" value={celsius} onChange={(value) => setTemp({ scale: 'c', value })} />
      <TemperatureInput label="Fahrenheit" value={fahrenheit} onChange={(value) => setTemp({ scale: 'f', value })} />
      {verdict && <p>{verdict}</p>}
    </div>
  )
}

export default function Demo() {
  return <Converter />
}
