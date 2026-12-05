import { render, screen } from '@testing-library/react'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { TaskList, type Task } from './exercise'

const tasks: Task[] = [
  { id: 1, title: 'Write tests', done: true },
  { id: 2, title: 'Make them pass', done: false },
  { id: 3, title: 'Ship it', done: false },
]

// React only logs the missing-key warning once per component, so collect it
// across every test in this file rather than spying in a single test.
const keyWarnings: unknown[][] = []
const originalError = console.error
beforeAll(() => {
  console.error = (...args: unknown[]) => {
    if (String(args[0]).includes('unique "key"')) keyWarnings.push(args)
    else originalError(...args)
  }
})
afterAll(() => {
  console.error = originalError
})

describe('TaskList', () => {
  it('renders one list item per task', () => {
    render(<TaskList tasks={tasks} />)
    const items = screen.getAllByRole('listitem')
    expect(items.map((li) => li.textContent)).toEqual(['Write tests', 'Make them pass', 'Ship it'])
  })

  it('marks done tasks with the "done" class', () => {
    render(<TaskList tasks={tasks} />)
    expect(screen.getByText('Write tests')).toHaveClass('done')
    expect(screen.getByText('Ship it')).not.toHaveClass('done')
  })

  it('keys list items (no React key warning)', () => {
    render(<TaskList tasks={tasks} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(keyWarnings).toHaveLength(0)
  })

  it('shows an empty state and no list when there are no tasks', () => {
    render(<TaskList tasks={[]} />)
    expect(screen.getByText('Nothing to do. Suspicious.')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('shows how many are remaining', () => {
    render(<TaskList tasks={tasks} />)
    expect(screen.getByText('2 remaining')).toBeInTheDocument()
  })

  it('does not render a stray "0" when everything is done', () => {
    const { container } = render(<TaskList tasks={[{ id: 1, title: 'Done', done: true }]} />)
    expect(container).not.toHaveTextContent(/0/)
  })
})
