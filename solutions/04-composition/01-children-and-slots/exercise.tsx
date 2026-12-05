import type { ReactNode } from 'react'

export type CardProps = {
  title: ReactNode
  actions?: ReactNode
  children: ReactNode
}

export function Card({ title, actions, children }: CardProps) {
  return (
    <article>
      <header>
        <h3>{title}</h3>
      </header>
      <div>{children}</div>
      {actions && <footer>{actions}</footer>}
    </article>
  )
}

export type ListProps<T> = {
  items: T[]
  getKey: (item: T) => string | number
  renderItem: (item: T, index: number) => ReactNode
  empty?: ReactNode
}

export function List<T>({ items, getKey, renderItem, empty = 'Nothing here.' }: ListProps<T>) {
  if (items.length === 0) return <>{empty}</>
  return (
    <ul>
      {items.map((item, i) => (
        <li key={getKey(item)}>{renderItem(item, i)}</li>
      ))}
    </ul>
  )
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
