`TemperatureInput` gets `value: string` and `onChange: (value: string) => void`. Then the input is `<input value={value} onChange={(e) => onChange(e.target.value)} />` and the `useState` goes away.
---
In `Converter`: `const [temp, setTemp] = useState({ scale: 'c', value: '' })`. Celsius is `temp.scale === 'c' ? temp.value : tryConvert(temp.value, toCelsius)`, and Fahrenheit is the mirror image.
---
Each input's `onChange` records which scale was edited: `onChange={(value) => setTemp({ scale: 'f', value })}`. For the verdict, parse the derived celsius string: `const c = Number.parseFloat(celsius)`. `NaN` comparisons are always false, which handles the empty case for you.
