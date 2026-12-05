// Exercise: A component is just a function
// Run `npm run watch` and make the tests in exercise.test.tsx pass.

export type GreetingProps = { name: string; excited?: boolean }

export function Greeting(props: GreetingProps) {
  // TODO: render <h1>Hello, {name}.</h1>, or "!" instead of "." when excited
  return null
}

export type UserCardProps = { name: string; role?: string }

export function UserCard(props: UserCardProps) {
  // TODO: a <section> with a <Greeting> and a <p> showing the role (default: "Developer")
  return null
}

// Shown in the playground (`npm run dev`). Feel free to fiddle.
export default function Demo() {
  return <UserCard name="Ash" role="Recovering Angular dev" />
}
