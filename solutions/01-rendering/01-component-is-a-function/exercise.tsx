export type GreetingProps = { name: string; excited?: boolean }

export function Greeting({ name, excited = false }: GreetingProps) {
  return (
    <h1>
      Hello, {name}
      {excited ? '!' : '.'}
    </h1>
  )
}

export type UserCardProps = { name: string; role?: string }

export function UserCard({ name, role = 'Developer' }: UserCardProps) {
  return (
    <section>
      <Greeting name={name} />
      <p>{role}</p>
    </section>
  )
}

export default function Demo() {
  return <UserCard name="Ash" role="Recovering Angular dev" />
}
