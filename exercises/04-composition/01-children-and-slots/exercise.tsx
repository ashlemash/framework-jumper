// Exercise: Children and slots
import type { ReactNode } from 'react'

export type CardProps = {
  title: ReactNode
  actions?: ReactNode
  children: ReactNode
}

export function Card({ title }: CardProps) {
  return (
    <article>
      <header>
        <h3>{title}</h3>
      </header>
      {/* TODO: the body (children) and an optional footer (actions) */}
    </article>
  )
}

export type ListProps<T> = {
  items: T[]
  getKey: (item: T) => string | number
  renderItem: (item: T, index: number) => ReactNode
  empty?: ReactNode
}

export function List<T>(props: ListProps<T>) {
  // TODO
  return null
}

export default function Demo() {
  const people = [
    { id: 1, name: 'Ada' },
    { id: 2, name: 'Grace' },
  ]
  return (
    <Card title="People" actions={<button>Invite</button>}>
      <List items={people} getKey={(p) => p.id} renderItem={(p, i) => `${i + 1}. ${p.name}`} />
    </Card>
  )
}
