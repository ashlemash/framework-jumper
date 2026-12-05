import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Card, List } from './exercise'

describe('Card', () => {
  it('renders the title and projects children into the body', () => {
    render(
      <Card title="Settings">
        <p>Body content</p>
      </Card>,
    )
    const card = screen.getByRole('article')
    expect(within(card).getByRole('heading', { name: 'Settings' })).toBeInTheDocument()
    expect(within(card).getByText('Body content')).toBeInTheDocument()
  })

  it('renders actions in a footer', () => {
    const { container } = render(
      <Card title="Settings" actions={<button>Save</button>}>
        body
      </Card>,
    )
    const footer = container.querySelector('article footer')
    expect(footer).not.toBeNull()
    expect(within(footer as HTMLElement).getByRole('button', { name: 'Save' })).toBeInTheDocument()
  })

  it('omits the footer entirely without actions', () => {
    const { container } = render(<Card title="Settings">body</Card>)
    expect(container.querySelector('footer')).toBeNull()
  })

  it('accepts JSX as a title', () => {
    render(
      <Card title={<em>Fancy</em>}>body</Card>,
    )
    expect(screen.getByRole('heading')).toContainHTML('<em>Fancy</em>')
  })
})

describe('List', () => {
  const users = [
    { id: 'a', name: 'Ada' },
    { id: 'g', name: 'Grace' },
  ]

  it('renders each item with renderItem, passing the index', () => {
    render(<List items={users} getKey={(u) => u.id} renderItem={(u, i) => <b>{`${i + 1}. ${u.name}`}</b>} />)
    const items = screen.getAllByRole('listitem')
    expect(items.map((li) => li.textContent)).toEqual(['1. Ada', '2. Grace'])
    expect(items[0].querySelector('b')).not.toBeNull()
  })

  it('shows a default empty state', () => {
    render(<List items={[]} getKey={() => 0} renderItem={() => null} />)
    expect(screen.getByText('Nothing here.')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('accepts a custom empty state', () => {
    render(<List items={[]} getKey={() => 0} renderItem={() => null} empty={<p>No users yet</p>} />)
    expect(screen.getByText('No users yet')).toBeInTheDocument()
  })
})
