// Exercise: Every render is a fresh function call
//
// This "works" in Angular. In React the number never changes. Why?

export function Counter() {
  let count = 0

  function increment() {
    count++
    console.log('count is now', count) // look: the variable does change...
  }

  return (
    <div>
      <p>Count: {count}</p>
      {/* TODO: <p>Double: …</p> */}
      <button onClick={increment}>Increment</button>
      {/* TODO: a Reset button */}
    </div>
  )
}

export default function Demo() {
  return <Counter />
}
