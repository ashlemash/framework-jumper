# Lift state up

**Angular brain:** two components need the same value, so you make a service, inject it into both, and maybe add a `BehaviorSubject` or a signal.

**React:** move the state to their **closest common parent** and pass it down as props, plus callbacks to change it. Each child becomes controlled.

## Side by side

```ts
// Angular
@Injectable() export class TemperatureService { celsius = signal('') }
// both inputs inject it and read/write it
```

```tsx
// React
function Converter() {
  const [celsius, setCelsius] = useState('')
  return (
    <>
      <TemperatureInput label="Celsius" value={celsius} onChange={setCelsius} />
      <TemperatureInput label="Fahrenheit" value={toF(celsius)} onChange={(f) => setCelsius(toC(f))} />
    </>
  )
}
```

## Why not a service?

React has an equivalent (context, module 4), but lifting is the default because:
- **The data flow is visible.** You can see in the JSX who owns what.
- **State lives as low as possible, but no lower.** Only the subtree that needs it re-renders.
- **There's a single source of truth.** Two children each holding a copy *will* drift apart. That's this exercise's bug.

## Store what the user typed

There's a subtlety here. If you store only Celsius and convert to Fahrenheit for display, then typing `1` in Fahrenheit becomes `-17.22 °C`, which converts back to... `1.00004`. The field fights the user. So store **which field was edited and its raw text**, and derive the other one:

```tsx
const [temp, setTemp] = useState({ scale: 'c', value: '' })
```

## Your task

1. Make `TemperatureInput` controlled: take `value` and `onChange(value: string)` props, and remove its internal state.
2. Lift state into `Converter` and derive the other field with the helpers provided.
3. Under the inputs, show `Boiling!` when the temperature is ≥ 100 °C and `Freezing!` when ≤ 0 °C, with nothing when the field is empty.
